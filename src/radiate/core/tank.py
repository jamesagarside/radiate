"""The oil tank: the measured level, how fast it falls, days left and the boiler's share.

Pure: the caller passes wall-clock seconds. Readings come from a tank-level sensor
through Home Assistant (`POST /api/v1/oil-tank`). The sensor is untrusted: an
ultrasonic sender resolves about 1 cm (roughly 22 L in the reference tank) and sends
the odd wild reading, so:

- The level is worked out from the last 24 hours, never one reading. Each reading stands
  until the next (for a day at most), so a level the tank held for 17 hours counts for 17
  hours however few readings said so. The level is the time-weighted mean of the readings
  near the time-weighted median. With no new readings, or none that differ for longer
  than the use allows, the last level is kept and marked stale, and days left count down
  at the measured rate.
- A refill, or a sudden drop, is readings that all stand well away from the level, agree
  with each other and hold for `JUMP_HOLD_S`. A repeat of a reading counts as a reading,
  so a wild one can come several times, but not for hours. One that goes back to where it
  was within `UNDO_S`, and never moved in between, was the sensor, and is undone. Oil used
  while there were no readings is not a sudden drop.
- Measured use is the slope of the daily levels (Theil-Sen, which resists odd days),
  whatever burned the oil and whether or not the burner was metered. A refill, a drop or a
  smaller one-off step starts a new stretch of days, with its own starting level and the
  same slope, so the rate outlives it. The range comes from how far the levels scatter
  about the line. When the last week disagrees with the last four, the rate has changed:
  it comes from the days since, and at first the range covers both. Days left come from
  the measured rate. The boiler's metered use stands in only until there has been one, and
  only while nothing else is known to burn oil: otherwise it gives the high figure alone.
- Measured use less the boiler's metered use is what something else took: an appliance on
  the tank, such as a range cooker, or a leak. `follow` says how much of the appliances'
  draw is on. Turning one off or on starts measured use again from the next day, and until
  there is enough of a fall the rate is what can be expected: the boiler's recent use and
  the draw of what is on. Oil that goes beyond what they should take is reported.
- The burn rate (litres per burner firing hour) is fitted to the daily levels against
  the cumulative firing hours and a constant draw a day, so a second appliance does not
  inflate it, unless that appliance also uses more in the cold: the two then can't be told
  apart. A day that was not metered throughout is left out. The nozzle rating stays what
  litres are counted from; the learned rate stands in here only when there is none.

Nothing here makes a heating decision. Only live readings are taken: a reading older
than the last one, or older than the 24-hour window, is ignored, so there is no way to
backfill tank history the sensor never measured.
"""

from __future__ import annotations

import math
import statistics
from collections.abc import Callable
from dataclasses import dataclass, field, replace
from datetime import date
from typing import Any

from .types import Reason, TankConfig

DAY_S = 86400.0
LATEST_S = 32_503_680_000.0  # the year 3000: a saved time after it can't be right
WINDOW_S = 24 * 3600  # the level is worked out over this long
MIN_READINGS = 3  # fewer: no level yet
STAND_S = WINDOW_S  # a reading stands for the level this long when no other follows
STALE_S = 6 * 3600  # no level worked out for this long: it is stale
STALE_ALERT_S = 24 * 3600
DAY_COVERED_S = 18 * 3600  # readings cover this much of a day, or it has no level
MAX_LITRES = 100_000.0

# The sender's step and the tank the thresholds below were set on. `limits` scales them.
REFERENCE_CAPACITY_L = 2650.0
DEFAULT_RESOLUTION_L = 22.0
NOISE_L = 150.0  # a reading this far from the level is noisy; a sudden drop is as big
REFILL_MIN_L = 200.0
AGREE_L = 60.0  # readings of a refill or a drop agree this well
AGREE_MIN_L = 20.0  # a fine sensor still sees the oil settle after a delivery
JUMP_HOLD_S = 3 * 3600
UNDO_S = 3 * 24 * 3600  # a jump that goes back within this long was the sensor
OUTAGE_S = 24 * 3600  # a drop after this long without readings is normal use, up to:
OUTAGE_USE_LPD = 60.0  # this much a day, until there is a measured rate
STEPS_KEPT = 50  # recent changes between readings, for the sensor's step
STEP_MIN_L = 1.0

MEASURE_DAYS = 28
RECENT_DAYS = 7  # compared with the rest, to notice a change
SHORTER_DAYS = (21, 14, 10, 7)  # the windows to try when they disagree
CHANGE_MIN_LPD = 1.0  # a smaller change, or a smaller share of the rate, is weather
CHANGE_SHARE = 0.25
CHANGE_SE = 2.5  # and it must be this many standard errors
PROVISIONAL_DAYS = 3
PROVISIONAL_STEPS = 2  # this much of a fall, or a range within:
PROVISIONAL_WITHIN = 0.5
MEASURED_STEPS = 5
MEASURED_WITHIN = 0.2
STILL_STEPS = 2  # no reading changed for as long as this much use takes: it's stuck
SWITCH_STEPS = 1.9  # a fall of about two steps since a switch, before it gives a rate
STUCK_STEPS = 1.5  # a level that then falls by more than this was behind
ONE_OFF_UP_STEPS = 1.1  # a step between two days this far from the usual fall, if the
ONE_OFF_DOWN_STEPS = 1.5  # days after it fall as usual, is a top-up or a loss
ONE_OFF_SPREADS = 6  # and this many times what one day differs from the next
ONE_OFF_AFTER = 0.35  # the days after may differ by this share of it
USUAL_DAYS = 10
FLOOR_STEPS = 0.5  # a range is at least this many sensor steps over the days measured

OTHER_RECENT_DAYS = (14, 7)
# `oil.unexplained`: this much more than the appliances should take, or this share of it.
OTHER_RISE_LPD = 1.5
# With a rating and a learnt draw, they should take the rating, but no more than this above
# what they were learnt to take. A rating that is too high would hide a small leak.
OTHER_OVER_LEARNT_LPD = 1.0
# The most an appliance should take with no rating and before its draw is learnt. It is an
# estimate, about twice what a range cooker normally burns, and only has to tell one from a
# bad leak until there are about three weeks of days.
OTHER_CEILING_LPD = 15.0
EXPECTED_WITHIN = 0.25  # how far off a rated draw or the boiler's recent use may be
SWITCHED = 0.1  # less than this share of a day off or on doesn't make it another sort of day
WEIGHTS_KEPT = 50
# Until the usual draw is learned (about three weeks), a rating is all there is to go by. It
# can be well out, and how much the draw varies isn't known, so a rise must be this much.
OTHER_UNLEARNT_LPD = 3.0
OTHER_UNLEARNT_SHARE = 0.5
OTHER_SE = 3.5
# `oil.above_rating`: the learnt draw is this much above the rating, or this share of it. A
# leak that was there while the draw was learnt is in it, and too small to be a rise.
ABOVE_RATING_LPD = 0.75
ABOVE_RATING_SHARE = 0.15
ABOVE_RATING_CLEAR = 0.5  # and it clears below this share of that
OTHER_BASE_WEEKS = 5
OTHER_CLOSES = 2  # day closes in a row that show a rise, before the alert
OTHER_HELD_S = 90 * 24 * 3600  # after this long, a rise is what it usually takes

FIT_MIN_DAYS = 21
FIT_MIN_STEPS = 5
FIT_WITHIN = 0.25  # the burn rate's 95 % margin, as a share of it
FIT_MIN_WEEKS = 4
RATE_MIN_LPH = 0.2
RATE_MAX_LPH = 5.0

USE_DAYS = 7  # recent boiler use: the mean of up to this many whole metered days
MISMATCH_RATIO = 1.5
MISMATCH_MIN_LPD = 0.5
MISMATCH_RECENT_DAYS = 10
MISMATCH_DAYS = 3  # whole metered days needed to compare the boiler with the tank
LOW_DAYS = 21
LOW_CLEAR_DAYS = 24
DROP_ALERT_S = 3 * 24 * 3600
DAYS_LEFT_MAX = 3 * 365  # a high figure beyond this says nothing
DAYS_KEPT = 120
RATE_LIMIT_LPD = 1000.0  # a saved rate beyond this is a fault in what was saved
READINGS_MAX = 1000  # in the window: a fast sender's are thinned out evenly
HOURS_MAX = 25.0  # in a local day, when the clocks go back
EPOCH_DAY = 719_163  # 1 January 1970 as a day label (`date.toordinal`)
DUMP_VERSION = 3
JUMPS_KEPT = 10
T95 = (12.71, 4.30, 3.18, 2.78, 2.57, 2.45, 2.36, 2.31, 2.26, 2.23)  # by degrees of freedom

Run = list[tuple[int, float, float]]  # (day, level, cumulative firing hours)


@dataclass(frozen=True, slots=True)
class Limits:
    """The litre thresholds for this tank and sensor."""

    noise: float
    refill: float
    agree: float


def limits(cfg: TankConfig, step: float | None = None) -> Limits:
    """`NOISE_L` and `REFILL_MIN_L` scaled by capacity, `AGREE_L` by the sensor's step
    (`step`, or the configured one). A small tank's stay a few steps wide, or the sensor's
    own flicker would cross them."""
    size = (cfg.capacity_l or REFERENCE_CAPACITY_L) / REFERENCE_CAPACITY_L
    step = step or cfg.resolution_l or DEFAULT_RESOLUTION_L
    return Limits(
        noise=max(NOISE_L * size, 3 * step),
        refill=max(REFILL_MIN_L * size, 4 * step),
        agree=max(AGREE_L * step / DEFAULT_RESOLUTION_L, AGREE_MIN_L),
    )


@dataclass(slots=True)
class TankDay:
    """One closed local day: the level at its close and the burner's firing hours.

    The level is the mean of the 24 hours before the close, so it stands for midday. None
    when readings covered too little of the day for that.
    `whole`: Radiate saw all of the day with the burner metered, so `firing_h` is the
    day's real firing time (heating plus hot-water store). `jump`: a refill or a sudden
    drop happened during the day, so levels before it can't be compared with its own.
    """

    day: int
    level: float | None
    firing_h: float | None
    whole: bool
    jump: bool = False
    still: bool = False  # there were readings, and none differed from the one before
    drawn: float = 1.0  # the share of the appliances' draw that was on, over the day


@dataclass(slots=True)
class Jump:
    """A refill or a sudden drop."""

    at: float
    before: float
    after: float
    day: int | None = None  # the first day closed after it
    moved: bool = False  # the readings went on changing after it, as a real level's do


@dataclass(frozen=True, slots=True)
class Use:
    """How fast the tank falls, in litres a day. `rate` is None until there is enough of
    a fall to say; `low` and `high` are what the tank allows, known from
    `PROVISIONAL_DAYS` on."""

    status: str  # waiting, provisional, measured
    rate: float | None = None
    low: float | None = None
    high: float | None = None
    days: int = 0
    drop_l: float = 0.0
    first_day: int | None = None  # the fit's first and last day
    last_day: int | None = None
    trend: str | None = None  # up or down: the last days disagree with the last 28
    usual: float | None = None  # the rate over the last 28, when they do
    carried: bool = False  # from earlier days: the latest ones can't say yet
    since: int | None = None  # fitted from this day, when the rate changed
    # down or up: the last day or two may be a one-off step that way, and are left out.
    pending: str | None = None


@dataclass(frozen=True, slots=True)
class Line:
    """One slope through stretches of daily levels, each with its own starting level."""

    rate: float
    half: float  # half the 95 % range
    floor: float  # the least that can be: what the sensor's step allows
    sigma: float  # litres the levels scatter about it
    sxx: float  # the days' spread, squared and summed
    days: int
    first_day: int
    last_day: int


@dataclass(frozen=True, slots=True)
class Other:
    """What something besides the boiler takes, in litres a day: lately, usually (with
    every appliance on; None until learnt) and at the most it should."""

    now: float
    usual: float | None
    most: float
    up: bool  # clearly more than that


@dataclass(frozen=True, slots=True)
class Draw:
    """What the appliances take, in litres a day, with every one of them on."""

    mid: float
    low: float
    high: float
    usual: float | None = None  # over all the weeks before the last, once there are enough


@dataclass(slots=True)
class Rise:
    """`oil.unexplained` is up: more oil goes than the boiler and the appliances take."""

    at: float
    full: float  # what the appliances take with every one on, from before the rise
    extra: float  # litres a day that nothing explains
    weight: float  # the share of the appliances' draw that was on when `extra` was found
    day: int  # the first day of it


@dataclass(frozen=True, slots=True)
class Fit:
    """The burn rate, with the draw a day that does not follow the burner."""

    status: str  # waiting, learning, learned, mismatch
    lph: float | None = None  # only once learned, or when no burner could have it
    days: int = 0
    drop_l: float = 0.0
    standing_lpd: float | None = None
    margin_lph: float | None = None


@dataclass(slots=True)
class Tank:
    readings: list[tuple[float, float]] = field(default_factory=list)  # (at, litres)
    source: str | None = None
    first_at: float | None = None  # first reading ever taken
    level: float | None = None  # kept when readings stop
    level_at: float | None = None  # the last reading the level was worked out with
    steps: list[float] = field(default_factory=list)  # recent changes between readings
    days: list[TankDay] = field(default_factory=list)  # oldest first
    refills: list[Jump] = field(default_factory=list)  # oldest first
    drops: list[Jump] = field(default_factory=list)  # oldest first
    jumped: bool = False  # a refill or a drop since the last day closed
    low: bool = False  # `oil.low` is up
    above: bool = False  # `oil.above_rating` is up
    rise: Rise | None = None  # `oil.unexplained` is up
    last_use: Use | None = None  # the last measured rate, for when there is none
    changed_at: float | None = None  # when a reading last differed from the one before
    since: int | None = None  # the day the rate last changed
    rising: tuple[int, int] | None = None  # day closes in a row with a rise: last, count
    draw: Draw | None = None  # the appliances', as last learnt
    # The share of the appliances' draw that is on, from each time it changed. 1 before.
    weights: list[tuple[float, float]] = field(default_factory=list)
    lph: float | None = field(default=None, compare=False)  # the burner's rate; not saved

    # --- the appliances -------------------------------------------------------------

    @property
    def weight(self) -> float:
        """The share of the appliances' draw that is on now."""
        return self.weights[-1][1] if self.weights else 1.0

    def follow(self, weight: float, lph: float | None, now: float) -> None:
        """What burns oil from now on: the share of the appliances' draw that is on, and
        the burner's rate in litres an hour."""
        self.lph = lph
        weight = round(min(1.0, max(0.0, weight)), 4)
        if weight != self.weight:
            self.weights = [*self.weights, (now, weight)][-WEIGHTS_KEPT:]

    def _present(self) -> Tank:
        """The tank with only the days since the appliances were last switched. Those
        before fell at another rate."""
        w = self.weight
        cut = len(self.days)
        while cut and abs(self.days[cut - 1].drawn - w) <= SWITCHED:
            cut -= 1
        if cut == 0:
            return self
        days = self.days[cut:]
        was, since = self.last_use, self.since
        if not days or was is None or was.last_day < days[0].day:
            was = None
        if not days or since is None or since < days[0].day:
            since = None
        return replace(self, days=days, last_use=was, since=since)

    def normal(self, cfg: TankConfig) -> tuple[Draw, str] | None:
        """What the appliances take with every one on, and whether that was `learned` from
        the tank or is what they are `rated` to. None when neither is known."""
        rated, learnt = cfg.rated_lpd, self.draw
        if not cfg.appliances or (rated is None and learnt is None):
            return None
        within = EXPECTED_WITHIN * (rated or 0.0)
        wide = learnt is not None and learnt.usual is None and learnt.high - learnt.low > 2 * within
        if learnt is None or (rated is not None and wide):
            return Draw(rated, rated - within, rated + within), "rated"
        return learnt, "learned"

    def learn_draw(self, cfg: TankConfig) -> None:
        """Keep what the appliances take, for when the tank can't say. A carried rate will
        do for the first."""
        use, w, lph = self.use(cfg), self.weight, self.lph
        hours = self._metered_hours(use)
        if use.rate is None or use.pending or not hours or not lph or w <= SWITCHED:
            return
        other = self.other(cfg, lph)
        if self.rise is not None or (other is not None and other.up):
            return
        if use.carried and self.draw is not None:
            return
        boiler = _mean(hours) * lph
        usual = other.usual if other is not None else self.draw.usual if self.draw else None
        self.draw = Draw(*(max(0.0, v - boiler) / w for v in (use.rate, use.low, use.high)), usual)

    def _most(self, cfg: TankConfig, usual: float | None) -> float | None:
        """The most the appliances should take with every one on."""
        rated = cfg.rated_lpd
        if usual is not None:
            return usual if rated is None else min(rated, usual + OTHER_OVER_LEARNT_LPD)
        return (OTHER_CEILING_LPD if rated is None else rated) if cfg.appliances else None

    def expected(self, cfg: TankConfig, boiler: float | None) -> Draw | None:
        """Litres a day the house should use now: the boiler's, and the draw of the
        appliances that are on. None when either isn't known."""
        normal, w = self.normal(cfg), self.weight
        if boiler is None or (normal is None and w > 0):
            return None
        draw = normal[0] if normal else Draw(0.0, 0.0, 0.0)
        extra = self.rise.extra if self.rise is not None else 0.0
        near, far = 1 - EXPECTED_WITHIN, 1 + EXPECTED_WITHIN
        return Draw(
            boiler + extra + w * draw.mid,
            (boiler + extra) * near + w * draw.low,
            (boiler + extra) * far + w * draw.high,
        )

    def _used(self, cfg: TankConfig, rate: float, start: float, now: float) -> float:
        """Litres used since `start`, at `rate` a day with the appliances as they are now."""
        normal = self.normal(cfg)
        other_way = mean_over(self.weights, start, now, 1.0) - self.weight
        litres = rate + (normal[0].mid * other_way if normal else 0.0)
        return max(0.0, litres * (now - start) / DAY_S)

    # --- readings -----------------------------------------------------------------

    def report(
        self,
        litres: float,
        at: float,
        now: float,
        source: str | None,
        cfg: TankConfig | None = None,
    ) -> bool:
        """Take a reading. Returns False when it was ignored (out of order, too old or
        implausible). A time in the future counts as now. The same level measured later
        is a new reading."""
        if not math.isfinite(litres) or not 0.0 <= litres <= MAX_LITRES:
            return False
        at = min(at, now)
        if at < now - WINDOW_S:
            return False
        if self.readings and at <= self.readings[-1][0]:
            return False
        cfg = cfg or TankConfig()
        lim = limits(cfg, self.resolution(cfg))
        self.source = source
        if self.first_at is None:
            self.first_at = at
        litres = float(litres)
        if self.readings:
            self._changed(litres - self.readings[-1][1], litres, at, lim, cfg)
        if self.changed_at is None:
            self.changed_at = at
        self.readings.append((at, litres))
        self._prune(now)
        if not self._off_level(now, lim):
            self._set_level(now, lim)
        return True

    def _changed(
        self, change: float, litres: float, at: float, lim: Limits, cfg: TankConfig
    ) -> None:
        """Note how far this reading is from the one before."""
        if change == 0:
            return
        step = self.resolution(cfg)
        if self._stuck(at, step, cfg) and abs(change) > STUCK_STEPS * step:
            # The sender had stopped without saying so. It is as if there were no readings
            # since the last that changed.
            self.level_at = self.changed_at
            self.readings.clear()
        self.changed_at = at
        if STEP_MIN_L <= abs(change) < lim.noise:
            self.steps = [*self.steps, abs(change)][-STEPS_KEPT:]
            if self.level is not None and abs(litres - self.level) < lim.noise:
                for j in (*self.refills[-1:], *self.drops[-1:]):
                    j.moved = True

    def _stuck(self, now: float, step: float, cfg: TankConfig) -> bool:
        """No reading has changed for longer than `STILL_STEPS` of use takes, at the least
        the house can be using: the sender repeats one level."""
        if self.changed_at is None:
            return False
        use = self._present().last_use
        low = use.low if use is not None else None
        if use is None and cfg.appliances and self.lph:
            recent = [d.firing_h for d in self.days if d.whole and d.firing_h is not None]
            expected = self.expected(cfg, _mean(recent[-USE_DAYS:]) * self.lph if recent else None)
            low = expected.low if expected is not None else None
        if low is None:
            return False
        step = max(step, statistics.median(self.steps or [DEFAULT_RESOLUTION_L]))
        return self._used(cfg, low, self.changed_at, now) > STILL_STEPS * step

    def forget(self) -> None:
        """The entity was cleared: drop the readings and the level, keep the days and
        refills. The next entity may read differently, so its days are a new stretch."""
        self.readings.clear()
        self.steps.clear()
        self.source = self.level = self.level_at = self.changed_at = None
        self.jumped = True
        self.low = False

    def stale(self, now: float, cfg: TankConfig | None = None) -> bool:
        cfg = cfg or TankConfig()
        return self._silent(now) or self._stuck(now, self.resolution(cfg), cfg)

    def _silent(self, now: float) -> bool:
        return self.level_at is None or now - self.level_at > STALE_S

    def resolution(self, cfg: TankConfig) -> float:
        """The sensor's step: configured, or the smallest recent change in its readings, but
        for the odd one."""
        if cfg.resolution_l or not self.steps:
            return cfg.resolution_l or DEFAULT_RESOLUTION_L
        return sorted(self.steps)[len(self.steps) // 10]

    def _prune(self, now: float) -> None:
        """Keep the window, and the reading that still stood when it began."""
        cutoff = now - WINDOW_S
        inside = sum(1 for at, _ in self.readings if at >= cutoff)
        self.readings = self.readings[-max(inside + 1, MIN_READINGS) :]
        if len(self.readings) > READINGS_MAX:
            # Evenly, so the level and the time covered stay as they were.
            apart = 2 * WINDOW_S / READINGS_MAX
            kept = self.readings[:1]
            for r in self.readings[1:-MIN_READINGS]:
                if r[0] - kept[-1][0] >= apart:
                    kept.append(r)
            self.readings = (kept + self.readings[-MIN_READINGS:])[-READINGS_MAX:]

    def _set_level(self, now: float, lim: Limits) -> None:
        level = _time_weighted(self.readings, now, lim.noise)
        if level is not None:
            self.level, self.level_at = level, self.readings[-1][0]

    def _covered(self, now: float) -> float:
        """Seconds of the window that readings cover. A gap longer than `STALE_S` doesn't
        count, though the level before it may have stood."""
        return sum(s for _, s in _held(self.readings, now, STALE_S))

    def _off_level(self, now: float, lim: Limits) -> bool:
        """Whether the latest readings stand well away from the level. The level is then
        left alone, until they have agreed for long enough to be a refill or a drop."""
        base = self.level
        if base is None:
            return False

        # A drop that was the sensor comes back by as little as a drop is.
        fell = self.drops and now - self.drops[-1].at <= UNDO_S
        up = lim.noise if fell else lim.refill

        def side(v: float) -> int:
            return 1 if v - base >= up else -1 if base - v >= lim.noise else 0

        where = side(self.readings[-1][1])
        if where == 0:
            return False
        run: list[tuple[float, float]] = []
        for at, v in reversed(self.readings):
            values = [v, *(x for _, x in run)]
            if side(v) != where or max(values) - min(values) > lim.agree:
                break
            run.insert(0, (at, v))
        if len(run) < MIN_READINGS or run[-1][0] - run[0][0] < JUMP_HOLD_S:
            return True
        at, after = run[0][0], float(statistics.median(v for _, v in run))
        away = at - (self.level_at if self.level_at is not None else at)
        self.readings = run  # the window starts again at the new level
        self._set_level(now, lim)
        if self._undo(where, at, after, lim):
            return True
        if where < 0 and away > OUTAGE_S:
            usual = self.last_use.high if self.last_use else None
            used = (OUTAGE_USE_LPD if usual is None else usual) * away / 86400
            if base - after - used < lim.noise:
                return True  # what was used while there were no readings
        self.jumped = True
        jump = Jump(at, base, after, moved=len({v for _, v in run}) > 1)
        if where > 0:
            self.refills = [*self.refills, jump][-JUMPS_KEPT:]
            self.low = False
        elif self.first_at is not None and at - self.first_at >= WINDOW_S:
            # On a sensor's first day it is as likely that the first readings were wild.
            self.drops = [*self.drops, jump][-JUMPS_KEPT:]
        return True

    def _undo(self, where: int, at: float, after: float, lim: Limits) -> bool:
        """Whether this jump takes the level back to where the last one left it, and no
        reading changed in between. That was the sensor: the last jump is forgotten, with
        the daily levels since. A real level goes on changing, so a delivery that is then
        lost stays on record. So does one from a sender that often stands still anyway."""
        jumps = self.drops if where > 0 else self.refills
        if not jumps or at - jumps[-1].at > UNDO_S or abs(after - jumps[-1].before) > lim.agree:
            return False
        known = [d for d in self.days if d.level is not None][-USUAL_DAYS:]
        if jumps[-1].moved or 2 * sum(d.still for d in known) > len(known):
            return False
        false = jumps.pop()
        if false.day is None:
            self.jumped = False
            return True
        for d in self.days:
            if d.day >= false.day:
                d.level = None
            if d.day == false.day:
                d.jump = False
        return True

    # --- days ----------------------------------------------------------------------

    def close_day(self, summary: dict, now: float, cfg: TankConfig | None = None) -> None:
        """A local day closed (an accounting summary, `radiate.core.accounting`)."""
        cfg = cfg or TankConfig()
        label = int(summary.get("day", 0))
        if not self._make_room(label, now):
            return
        firing_h = _firing_hours(summary)
        seen = not self._silent(now) and self._covered(now) >= DAY_COVERED_S
        day = TankDay(
            label,
            self.level if seen else None,
            firing_h,
            firing_h is not None,
            self.jumped,
            seen and self.changed_at is not None and now - self.changed_at >= WINDOW_S,
            round(mean_over(self.weights, now - DAY_S, now, 1.0), 4),
        )
        if self.days and self.days[-1].day == label:  # closed twice: the clock was set back
            before = self.days.pop()
            day.jump = day.jump or before.jump
            if day.level is None:
                day.level, day.still = before.level, before.still
            if not day.whole:
                day.firing_h, day.whole = before.firing_h, before.whole
        self.days = [*self.days, day][-DAYS_KEPT:]
        for j in (*self.refills, *self.drops):
            if j.day is None:
                j.day = label
        self.jumped = False
        use = self.use(cfg)
        if use.rate is not None and not use.carried and not use.pending:
            self.last_use = replace(use, status="provisional", trend=None, usual=None, since=None)
            self.since = use.since
        self.learn_draw(cfg)

    def levels(self, today: int, span: int) -> list[dict]:
        """The level on each of the `span` days before `today` (both `date.toordinal()`),
        from the first one kept to the last, for a chart. `litres` is None for a day
        without enough readings, or with Radiate off. `jump`: a refill or a sudden drop
        happened, so the line breaks before that day."""
        kept = {d.day: d for d in self.days if today - span <= d.day < today}
        if not kept:
            return []
        out = []
        for label in range(min(kept), max(kept) + 1):
            d = kept.get(label)
            level = d.level if d is not None else None
            out.append(
                {
                    "day": date.fromordinal(label).isoformat(),
                    "litres": None if level is None else round(level),
                    "jump": d is not None and d.jump,
                }
            )
        return out

    def _make_room(self, label: int, now: float) -> bool:
        """Keep the days in order when the clock was wrong. Returns False for a day that
        doesn't belong: closed by a clock that has since been put right."""
        if not self.days or label >= self.days[-1].day:
            return True
        if abs(now / 86400 + EPOCH_DAY - label) > 3 and self.days[-1].day - label > 3:
            return False
        self.days = [d for d in self.days if d.day <= label]
        return True

    def _runs(
        self,
        step: float,
        keep: Callable[[TankDay], bool] = lambda d: True,
        drop: set[int] | None = None,
    ) -> list[Run]:
        """The daily levels as (day, level, cumulative firing hours at midday), in
        stretches that one line can go through: a new one starts at a refill, a drop or a
        smaller one-off step, and after a day that `keep` leaves out. The levels of `drop`
        days, by default the last ones that may be such a step, are left out."""
        runs: list[Run] = [[]]
        levels = self._levels(step)
        starts, mixed, pending, _ = self._one_offs(levels, step)
        drop = mixed | (pending if drop is None else drop)
        hours = 0.0
        for d in self.days:
            if d.jump or d.day in starts:
                runs.append([])
            if not keep(d):
                runs.append([])
                continue
            h = d.firing_h or 0.0
            if d.day in levels and d.day not in drop:
                runs[-1].append((d.day, levels[d.day], hours + h / 2))
            hours += h
        return [r for r in runs if r]

    def stretches(self, cfg: TankConfig) -> list[Run]:
        """The daily levels in stretches without a refill, a drop or a one-off step."""
        return self._runs(self.resolution(cfg))

    def _levels(self, step: float) -> dict[int, float]:
        """The daily levels, without those of a sender that stood still and then turned
        out to be behind."""
        known = [d for d in self.days if d.level is not None]
        levels = {d.day: d.level for d in known}
        spell: list[TankDay] = []
        for d in known:
            if d.still and not d.jump:
                spell.append(d)
                continue
            if len(spell) > 1 and (d.jump or spell[-1].level - d.level > STUCK_STEPS * step):
                for s in spell:
                    del levels[s.day]
            spell = []
        return levels

    def _standing(self) -> set[int]:
        """The last days, if no reading has changed in them."""
        found = set()
        for d in reversed([d for d in self.days if d.level is not None]):
            if not d.still:
                break
            found.add(d.day)
        return found

    def _one_offs(
        self, levels: dict[int, float], step: float
    ) -> tuple[set[int], set[int], set[int], str | None]:
        """Top-ups and losses too small to be a refill or a drop. The level stands apart
        from the usual fall between two days, and the days after it fall as the days
        before did. When they don't, the rate has changed.

        Gives the first days after one, the days one happened in, and the last day or two
        while there are no days after them to tell, with the way that step went."""
        days = sorted(levels)
        jumps = {d.day for d in self.days if d.jump}
        n = len(days)

        def broken(i: int, j: int) -> bool:
            return any(days[i] < x <= days[j] for x in jumps)

        def fall(i: int, j: int) -> float:
            return levels[days[i]] - levels[days[j]]

        rates = [
            None if broken(i, i + 1) else fall(i, i + 1) / (days[i + 1] - days[i])
            for i in range(n - 1)
        ]

        def usual(i: int) -> tuple[float, float] | None:
            """The usual fall a day by day `i`, and how big a step stands clear of it."""
            near = [x for x in rates[: max(0, i)] if x is not None][-USUAL_DAYS:]
            if len(near) < 3:
                near = [x for x in rates[i + 2 :] if x is not None][:USUAL_DAYS]
            if len(near) < 3:
                return None
            middle = statistics.median(near)
            spread = 1.4826 * statistics.median(abs(x - middle) for x in near)
            return middle, ONE_OFF_SPREADS * spread

        def off(i: int, j: int, rate: float, least: float) -> float | None:
            """How far the fall from day `i` to `j` is from the usual, when that's clear."""
            x = fall(i, j) - rate * (days[j] - days[i])
            steps = ONE_OFF_DOWN_STEPS if x > 0 else ONE_OFF_UP_STEPS
            return x if abs(x) > max(steps * step, least) else None

        found = []
        for k in range(1, n - 2):
            near, end = usual(k - 1), min(k + 3, n - 1)
            while end > k + 2 and broken(k + 1, end):
                end -= 1
            if near is None or broken(k - 1, end):
                continue
            x = off(k - 1, k + 1, *near)
            if x is None:
                continue
            after = fall(k + 1, end) / (days[end] - days[k + 1]) - near[0]
            if abs(after) < ONE_OFF_AFTER * abs(x):
                found.append((abs(x), k))
        starts, mixed, at = set(), set(), set()
        for _, k in sorted(found, reverse=True):
            if not at & {k - 1, k + 1}:
                at.add(k)
                mixed.add(days[k])
                starts.add(days[k + 1])
        return starts, mixed, *self._pending(days, at, broken, rates, usual, off)

    @staticmethod
    def _pending(days, at, broken, rates, usual, off) -> tuple[set[int], str | None]:
        n = len(days)
        for back in (2, 1):
            i = n - 1 - back
            if i < 1 or broken(i, n - 1) or at & {n - 3, n - 2, n - 1}:
                continue
            near = usual(i)
            x = off(i, n - 1, *near) if near else None
            before = rates[i - 1]
            # A fall that was off the day before as well is a new rate.
            if x is not None and (before is None or abs(before - near[0]) < abs(x) / 4):
                return set(days[i + 1 :]), "down" if x > 0 else "up"
        return set(), None

    def use(self, cfg: TankConfig) -> Use:
        """How fast the tank falls (module docstring)."""
        here = self._present()
        use = here._use(cfg)
        return here._since_switch(use, self.resolution(cfg)) if self.weights else use

    def _since_switch(self, use: Use, step: float) -> Use:
        """`use`, once the appliances have been switched. The new rate can be so slow that a
        step of the sensor takes weeks. A sender that doesn't flicker then shows nothing, and
        a whole step within a day or two, so one step says only that the rate is below what
        would have shown two. From the second step on, the fall since the switch gives the
        rate, for as long as the last weeks alone fell by less."""
        runs = [r for r in self._runs(step) if len(r) > 1]
        days = sum(r[-1][0] - r[0][0] for r in runs)
        if not days:
            return use
        fell = _fall(runs)
        rate, half = max(0.0, fell) / days, len(runs) * step / days
        ends = {"days": days, "first_day": runs[0][0][0], "last_day": runs[-1][-1][0]}
        high = rate + half
        if use.pending and use.high is not None:
            high = max(high, use.high)
        if fell < (len(runs) - 1 + SWITCH_STEPS) * step:
            if use.carried:
                return use
            return Use(
                "waiting", None, 0.0, high, drop_l=max(0.0, fell), pending=use.pending, **ends
            )
        short = use.rate is None or use.drop_l < SWITCH_STEPS * step
        if short or (use.carried and half < (use.high - use.low) / 2):
            low = max(0.0, rate - half)
            return Use("provisional", rate, low, high, drop_l=fell, pending=use.pending, **ends)
        return use

    def _use(self, cfg: TankConfig) -> Use:
        step = self.resolution(cfg)
        *_, pending, way = self._one_offs(self._levels(step), step)
        use = self._measured(self._runs(step, drop=pending), step)
        standing = self._standing()
        if standing:
            # A level that stands still isn't slow use until it has moved again.
            before = self._measured(self._runs(step, drop=pending | standing), step)
            if before.rate is not None and (use.rate is None or use.rate < before.rate):
                use = before
        if not pending or use.rate is None:
            return use
        # The figure leaves out what may be a one-off. The range doesn't.
        all_days = self._measured(self._runs(step, drop=set()), step)
        low, high = use.low, use.high
        if all_days.rate is not None:
            low, high = min(low, all_days.low), max(high, all_days.high)
        return replace(
            use, status="provisional", low=low, high=high, trend=None, usual=None, pending=way
        )

    def _measured(self, runs: list[Run], step: float) -> Use:
        if not runs:
            return self._carried(Use("waiting"))
        last = runs[-1][-1][0]
        first = last - MEASURE_DAYS
        long = _line(runs, first, last, step)
        if long is None or long.days < PROVISIONAL_DAYS:
            return self._carried(Use("waiting", days=long.days if long else 0))
        line, trend, usual, since = long, None, None, None
        changed, seen = _compare(runs, long, first, last, step)
        if changed is not None:
            since = _bend(runs, first, last)
        elif self.since is not None and self.since > first:
            # The change is too far back to show against the whole window, but still in it.
            after = _line(runs, self.since, last, step)
            if after is not None and after.days >= RECENT_DAYS:
                line, since = after, self.since
                changed, seen = _compare(runs, after, since, last, step)
                if changed is not None:
                    long, since = after, _bend(runs, since, last)
        low, high, settled = line.rate - line.half, line.rate + line.half, True
        if changed is not None:
            recent, sigma = changed
            tries = [_line(runs, last - n, last, step) for n in SHORTER_DAYS]
            after = _line(runs, since, last, step) if since is not None else None
            if after is not None and after.days >= RECENT_DAYS:
                tries.insert(0, after)
            line = next(
                (w for w in tries if w is not None and not _differ(recent, w, sigma)), recent
            )
            trend, usual = "up" if recent.rate > long.rate else "down", long.rate
            fits = (line, recent) if line is after else (long, line, recent)
            low = min(w.rate - w.half for w in fits)
            high = max(w.rate + w.half for w in fits)
            settled = False
        else:
            # Too small a change to report still has to be in the range.
            for recent, sigma in seen:
                if abs(recent.rate - line.rate) > max(line.half, _error(recent, line, sigma)):
                    low, high, settled = min(low, recent.rate), max(high, recent.rate), False
        ends = {"days": line.days, "first_day": line.first_day, "last_day": line.last_day}
        ends["since"] = since
        if high <= 0:
            return self._carried(Use("waiting", **ends))  # rising: not a fall to measure
        rate, low = max(0.0, line.rate), max(0.0, low)
        drop, half = rate * line.days, line.half
        if drop < PROVISIONAL_STEPS * step and half > PROVISIONAL_WITHIN * rate:
            return self._carried(Use("waiting", None, low, high, drop_l=drop, **ends))
        was = self.last_use
        if was is not None and line.first_day > was.last_day and low <= was.rate <= high:
            if high - low > was.high - was.low:
                return replace(was, carried=True)  # new days after a gap, and less sure
        enough = drop >= MEASURED_STEPS * step and half <= PROVISIONAL_WITHIN * rate
        measured = settled and (enough or half <= MEASURED_WITHIN * rate)
        status = "measured" if measured else "provisional"
        return Use(status, rate, low, high, drop_l=drop, trend=trend, usual=usual, **ends)

    def _carried(self, use: Use) -> Use:
        """The last measured rate, when the latest days can't give one."""
        was = self.last_use
        if was is None:
            return use
        return replace(was, carried=True)

    def other(self, cfg: TankConfig, lph: float | None) -> Other | None:
        """What something besides the boiler takes: over the last week or two, or since the
        appliances were switched, and usually (over all the days kept before that). None
        when there is too little to say."""
        if not lph:
            return None
        step, w = self.resolution(cfg), self.weight
        runs = self._present()._runs(step)
        if not runs:
            return None
        first, last = runs[0][0][0], runs[-1][-1][0]
        every = self._weeks(step, lph)
        windows = [n for n in OTHER_RECENT_DAYS if n - 2 <= last - first]
        if not windows and last - first >= PROVISIONAL_DAYS:
            windows = [last - first]
        if self.rise is not None and PROVISIONAL_DAYS <= last - self.rise.day < max(
            windows, default=0
        ):
            windows = [last - self.rise.day]  # not the days before it
        found = None
        for days in windows:
            split = last - days
            line = _line(runs, split, last, step, quick=True)
            burned = self._hours(max(split, first), last)
            if line is None or line.days < days - 2 or len(burned) < MISMATCH_DAYS:
                continue
            weeks = [v for end, v in every if end <= split]
            usual, spread = self.draw.usual if self.draw is not None else None, 0.0
            if len(weeks) >= OTHER_BASE_WEEKS:
                usual = statistics.median(weeks)
                # How much a week differs from the next anyway.
                spread = 1.4826 * statistics.median(abs(v - usual) for v in weeks)
            most = self._most(cfg, usual)
            if most is None:
                continue
            now = line.rate - _mean(burned) * lph
            # And how much a longer stretch does.
            chance = math.hypot(line.sigma / math.sqrt(line.sxx), w * spread * math.sqrt(7 / days))
            normal = w * (most if usual is None else usual)
            margin = _margin(normal)
            if usual is None:
                margin = max(OTHER_UNLEARNT_LPD, OTHER_UNLEARNT_SHARE * normal)
            need = max(margin, OTHER_SE * chance, line.floor)
            here = [d.still for d in self.days if split <= d.day <= last and d.level is not None]
            if 2 * sum(here) > len(here):
                # A sender that doesn't flicker falls a whole step at once. One step gives
                # the line at most this slope, and says nothing about the rate.
                need = max(need, 1.5 * step / days)
            up = now - normal > need and now - w * most > _margin(w * most)
            if w <= SWITCHED and up:
                # With everything off it has to be more than the sensor's step can make of it.
                seen = [p for r in runs if len(p := [q for q in r if q[0] >= split]) > 1]
                span = sum(p[-1][0] - p[0][0] for p in seen)
                up = span > 0 and (_fall(seen) - len(seen) * step) / span > _mean(burned) * lph
            found = Other(now, usual, w * most, up)
            if found.up:
                break
        return found

    def _weeks(self, step: float, lph: float) -> list[tuple[int, float]]:
        """(last day, litres a day besides the boiler's with every appliance on) of each
        week with the same ones on throughout. A week, so that one day's error in the level
        matters little."""
        found = []
        days = {d.day: d for d in self.days}
        for r in self._runs(step, lambda d: d.drawn > SWITCHED):
            levels = {x: v for x, v, _ in r}
            for x, v, _ in r:
                if x + 7 not in levels:
                    continue
                week = [days[i] for i in range(x, x + 8) if i in days]
                burned = [d.firing_h for d in week if d.whole and d.firing_h is not None]
                drawn = [d.drawn for d in week]
                if burned and max(drawn) - min(drawn) <= SWITCHED:
                    other = (v - levels[x + 7]) / 7 - _mean(burned) * lph
                    found.append((x + 7, other / _mean(drawn)))
        return found

    def _boiler_explains(self, use: Use, lph: float | None) -> bool | None:
        """Whether the boiler's own use accounts for most of a change in `use`."""
        if use.trend is None or use.rate is None or use.usual is None or not lph:
            return None
        if use.rate == use.usual:  # the rate since a change can come out the same
            return None
        lately = self._hours(use.last_day - RECENT_DAYS, use.last_day)
        before = self._hours(use.last_day - MEASURE_DAYS, use.last_day)
        if min(len(lately), len(before)) < MISMATCH_DAYS:
            return None
        return (_mean(lately) - _mean(before)) * lph / (use.rate - use.usual) > 0.5

    def fit(self, cfg: TankConfig, nozzle_lph: float | None = None) -> Fit:
        """Litres per firing hour, and the litres a day that don't follow the burner.

        Least squares over the whole metered days. Each unbroken stretch of them has its
        own starting level, so a refill or a day left out breaks nothing."""
        step = self.resolution(cfg)
        # The other draw has to be the same throughout: the sort of day there are most of.
        sorts = [round(d.drawn, 1) for d in self.days if d.whole]
        if not sorts:
            return Fit("waiting")
        sort = statistics.mode(sorts)

        def alike(d: TankDay) -> bool:
            return d.whole and abs(d.drawn - sort) <= SWITCHED

        days = sum(1 for d in self.days if alike(d))
        drop = sum(max(0.0, r[0][1] - r[-1][1]) for r in self._runs(step))
        found = _burn_rate([r for r in self._runs(step, alike) if len(r) > 1], step)
        if found is None:
            return Fit("learning", days=days, drop_l=drop)
        rate, standing, margin = found
        learning = Fit("learning", None, days, drop, None, margin)
        if days < FIT_MIN_DAYS or drop < FIT_MIN_STEPS * step:
            return learning
        # A bigger or smaller burner than most widens what its rate can be.
        most = max(RATE_MAX_LPH, 1.5 * (nozzle_lph or 0.0))
        least = min(RATE_MIN_LPH, (nozzle_lph or 1.0) / 1.5)
        if rate - margin > most or rate + margin < least:
            return Fit("mismatch", rate, days, drop, standing, margin)
        if not least <= rate <= most or margin > FIT_WITHIN * rate:
            return learning
        return Fit("learned", rate, days, drop, standing, margin)

    # --- the view ------------------------------------------------------------------

    def view(
        self,
        now: float,
        history: list[dict],
        nozzle_lph: float | None,
        iso: Callable[[float], str],
        cfg: TankConfig | None = None,
    ) -> dict[str, Any]:
        """The tank for `state`: `history` is the ledger's closed days, oldest first."""
        cfg = cfg or TankConfig()
        level = self.level
        last = self.readings[-1] if self.readings else None
        noise = limits(cfg, self.resolution(cfg)).noise
        noisy = sum(1 for _, v in self.readings if level is not None and abs(v - level) > noise)
        use, fit = self.use(cfg), self.fit(cfg, nozzle_lph)
        learned = fit.status == "learned"
        lph, lph_basis = nozzle_lph, "nozzle"
        if not nozzle_lph and learned:
            lph, lph_basis = fit.lph, "learned"

        # The boiler over the days the tank was measured on, and over the last week.
        same = self._metered_hours(use)
        recent = recent_firing_hours(history)
        boiler = _mean(same) * lph if same and lph else None
        lately = _mean(recent) * lph if recent and lph else None

        rate, basis, days = use.rate, "measured", use.days
        least, most = use.low, use.high  # the house uses between these
        if rate is None:
            least, most, days = None, None, len(recent)
            expected = self.expected(cfg, lately) if cfg.appliances else None
            if expected is not None:
                basis = "expected"
                rate, least, most = (
                    min(max(v, use.low or 0.0), math.inf if use.high is None else use.high)
                    for v in (expected.mid, expected.low, expected.high)
                )
            else:
                rate, basis = lately, lph_basis
                normal = self.normal(cfg)
                if cfg.appliances and normal is not None:
                    rate = (rate or 0.0) + self.weight * normal[0].low
                if not rate or use.high is not None and rate > use.high:
                    rate = None
                elif cfg.appliances or (use.low is not None and rate < use.low):
                    rate, least = None, rate  # something else takes oil as well
        usable = None if level is None else max(0.0, level - cfg.reserve_l)
        # Without readings the tank still empties.
        stuck, stale = self._stuck(now, self.resolution(cfg), cfg), self.stale(now, cfg)
        seen_at = self.changed_at if stuck else self.level_at

        def days_at(
            litres_a_day: float | None, longest: float = math.inf, since: float | None = None
        ) -> int | None:
            """Days left at a rate, after what was used unseen (at `since`, or the same)."""
            if usable is None or not litres_a_day:
                return None
            left = usable
            if stale and seen_at is not None:
                unseen = litres_a_day if since is None else since
                left -= self._used(cfg, unseen, seen_at, now)
            left = max(0.0, left / litres_a_day)
            return round(left) if left <= longest else None

        measured = use.rate is not None
        share = boiler if boiler is not None else lately
        compared = measured and boiler is not None
        other = self.other(cfg, lph)
        refills = [_jump(r, iso, "added_litres") for r in self.refills]
        drops = [_jump(d, iso, "lost_litres") for d in self.drops]
        return {
            "source": self.source,
            "capacity_litres": cfg.capacity_l,
            "reserve_litres": cfg.reserve_l,
            "level_litres": _whole(level),
            "reading_litres": _whole(last[1]) if last else None,
            "measured_at": iso(last[0]) if last else None,
            "age_s": round(now - last[0]) if last else None,
            "stale": stale,
            # Readings arrive, but none has changed for longer than the use allows.
            "stuck": stuck,
            "readings": len(self.readings),
            "noisy_readings": noisy,
            # When the first reading came: there is no tank history before it.
            "measured_since": iso(self.first_at) if self.first_at is not None else None,
            "measured_use": {
                "status": use.status,
                "litres_per_day": _r(use.rate),
                "low": _r(use.low) if measured else None,
                "high": _r(use.high) if measured else None,
                "days": use.days,
                "drop_litres": round(use.drop_l),
                "resolution_litres": round(self.resolution(cfg), 1),
                # The last days fall faster (`up`) or slower than the last 28, which fell
                # at `usual_litres_per_day`.
                "trend": use.trend,
                "usual_litres_per_day": _r(use.usual),
                # From earlier days: the latest ones can't say yet.
                "carried": use.carried,
                # The last day or two may be a one-off top-up or loss. The rate leaves them
                # out until the next days tell.
                "step_pending": use.pending is not None,
                "step_direction": use.pending,
                # Whether the boiler's metered use accounts for the trend.
                "boiler_explains": self._boiler_explains(use, lph),
            },
            # The rate days left were worked out from, and where it came from.
            "use_litres_per_day": _r(rate),
            "use_days": days,
            "use_rate": basis if rate is not None else None,
            "days_left": days_at(rate),
            "days_left_low": days_at(most),
            "days_left_high": days_at(least, DAYS_LEFT_MAX),
            # With every other appliance off.
            "days_left_boiler_only": days_at(share, DAYS_LEFT_MAX, rate),
            "shares": {
                "boiler_litres_per_day": _r(share),
                "other_litres_per_day": _r(max(0.0, use.rate - boiler)) if compared else None,
                "other_low": _r(max(0.0, use.low - boiler)) if compared else None,
                "other_high": _r(max(0.0, use.high - boiler)) if compared else None,
                "boiler_ratio": _r(boiler / use.rate) if compared else None,
                "other_name": cfg.appliance_names,
                "other_on": self.weight > 0 if cfg.appliances else None,
                # The whole metered days the boiler's use is the mean of.
                "boiler_days": len(same) if boiler is not None else len(recent),
                # The last week or two, all the days before with every appliance on, the
                # most the ones that are on should take, and whether it is clearly more.
                # None with too few days to compare.
                "other_recent_litres_per_day": _r(max(0.0, other.now)) if other else None,
                "other_usual_litres_per_day": _r(max(0.0, other.usual))
                if other and other.usual is not None
                else None,
                "other_most_litres_per_day": _r(max(0.0, other.most)) if other else None,
                "other_up": other.up if other else None,
                # What the appliances are rated to take with every one on.
                "other_rated_litres_per_day": _r(cfg.rated_lpd),
            },
            "mismatch": self._mismatch(cfg, use, boiler, len(same), lph),
            "burn_rate": {
                "status": fit.status,
                "litres_per_hour": _r(fit.lph, 3),
                "margin_lph": _r(fit.margin_lph, 3),
                "standing_litres_per_day": _r(fit.standing_lpd),
                "nozzle_lph": nozzle_lph,
                "ratio": round(fit.lph / nozzle_lph, 3) if learned and nozzle_lph else None,
                "days": fit.days,
                "days_needed": FIT_MIN_DAYS,
                "drop_litres": round(fit.drop_l),
                "drop_needed_litres": round(FIT_MIN_STEPS * self.resolution(cfg)),
            },
            "refills": refills,
            "last_refill": refills[-1] if refills else None,
            "drops": drops,
            "last_drop": drops[-1] if drops else None,
        }

    def _mismatch(
        self, cfg: TankConfig, use: Use, boiler: float | None, days: int, lph: float | None
    ) -> str | None:
        """Whether the tank and the boiler's metered use disagree by more than the sensor
        and the nozzle rating can explain."""
        if use.rate is not None and boiler is not None and days >= MISMATCH_DAYS:
            if use.low > max(MISMATCH_RATIO * boiler, boiler + MISMATCH_MIN_LPD):
                return "faster"
        # A level that stops falling while the boiler burns shows first in the last days.
        step = self.resolution(cfg)
        runs = self._present()._runs(step)
        last = runs[-1][-1][0] if runs else 0
        for window in (MISMATCH_RECENT_DAYS, MEASURE_DAYS):
            line = _line(runs, last - window, last, step)
            burned = self._hours(line.first_day, last) if line and lph else []
            if line is None or line.days < PROVISIONAL_DAYS or len(burned) < MISMATCH_DAYS:
                continue
            high = max(0.0, line.rate + line.half)
            if _mean(burned) * lph > max(MISMATCH_RATIO * high, high + MISMATCH_MIN_LPD):
                return "slower"
        return None

    def _metered_hours(self, use: Use) -> list[float]:
        """Firing hours of the whole metered days the tank was measured over."""
        if use.first_day is None or use.last_day is None:
            return []
        return self._hours(use.first_day, use.last_day)

    def _hours(self, first: int, last: int) -> list[float]:
        return [
            d.firing_h
            for d in self.days
            if d.whole and d.firing_h is not None and first <= d.day <= last
        ]

    def alerts(self, view: dict[str, Any], now: float) -> list[Reason]:
        """What the householder should know, from `view`."""
        found: list[Reason] = []
        shares = view["shares"]
        self.low, left = is_low(view, self.low)
        if self.low:
            found.append(Reason("oil.low", low_text(view), None, {"days_left": left}))
        drop = self.drops[-1] if self.drops else None
        refilled = bool(self.refills and drop and self.refills[-1].at > drop.at)
        if drop and not refilled and now - drop.at <= DROP_ALERT_S:
            lost = round(drop.before - drop.after)
            found.append(
                Reason(
                    "oil.sudden_drop",
                    f"The oil tank fell suddenly, by about {lost} L. Check the tank and its "
                    "pipes for a leak, and that nobody has taken oil",
                    None,
                    {"litres": lost},
                )
            )
        if self.level_at is not None and now - self.level_at > STALE_ALERT_S:
            found.append(
                Reason(
                    "oil.level_stale",
                    "No oil tank reading for more than a day. Days of oil left are estimated "
                    "from the last one. Check the tank sensor and its battery",
                )
            )
        elif view["stuck"]:
            found.append(
                Reason(
                    "oil.level_stale",
                    "The oil tank reading hasn't changed for longer than it should at the rate "
                    "oil is used. Days of oil left are estimated from when it last did. Check "
                    "the tank sensor"
                    + (
                        f". If the {_lower(shares['other_name'])} is off, turn it off in Settings"
                        if shares["other_on"]
                        else ""
                    ),
                )
            )
        text = _rise_text(view, self._risen(view, now)) or self._above_rating(view)
        if text is not None:
            found.append(Reason(*text))
        text = _mismatch_text(view)
        if text is not None:
            found.append(Reason("oil.accounting_mismatch", text))
        return found

    def _risen(self, view: dict[str, Any], now: float) -> Rise | None:
        """The oil that neither the boiler nor the appliances explain. What they should take
        is kept from when it was found: as the days go by, a leak that goes on would become
        the usual."""
        shares, w = view["shares"], self.weight
        lately, up = shares["other_recent_litres_per_day"], shares["other_up"]
        last = self.days[-1].day if self.days else 0
        if not up:
            self.rising = None
        elif self.rising is None or self.rising[0] != last:
            self.rising = (last, self.rising[1] + 1 if self.rising else 1)
        rise = self.rise
        if rise is None:
            if up and self.rising[1] >= OTHER_CLOSES:
                usual = shares["other_usual_litres_per_day"]
                if usual is None:  # what it took before, or the most it should
                    usual = shares["other_most_litres_per_day"] / w if w else 0.0
                    if self.draw is not None:
                        usual = min(usual, self.draw.mid) if w else self.draw.mid
                began = self._began(view["measured_use"]["resolution_litres"])
                self.rise = Rise(now, usual, lately - w * usual, w, began)
            return self.rise
        if lately is not None:
            rise.extra = lately - w * rise.full
        elif w > rise.weight:  # what was turned on explains that much of it
            rise.extra -= (w - rise.weight) * rise.full
        rise.weight = w
        explained = rise.extra <= _margin(w * rise.full)
        if not up and (explained or (lately is not None and now - rise.at > OTHER_HELD_S)):
            self.rise = None
        return self.rise

    def _above_rating(self, view: dict[str, Any]) -> tuple[str, str] | None:
        """(code, message) when what the appliances were learnt to take is more than their
        rating. With the rating too high, a small leak from the start is learnt as theirs."""
        shares = view["shares"]
        rated, usual = shares["other_rated_litres_per_day"], self.draw and self.draw.usual
        was, self.above = self.above, False
        if not rated or not usual or self.weight <= SWITCHED:
            return None
        if sum(d.level is not None for d in self.days) < MEASURE_DAYS:
            return None  # learnt from too few weeks to hold against the maker's figure
        margin = max(ABOVE_RATING_LPD, ABOVE_RATING_SHARE * rated)
        if usual - rated <= margin * (ABOVE_RATING_CLEAR if was else 1.0):
            return None
        self.above = True
        return (
            "oil.above_rating",
            f"About {usual:.1f} L a day seems to go to the {_lower(shares['other_name'])}, more "
            f"than the rated {rated:.1f} L. If the rating is right, check the tank and its pipes "
            "for a leak. If not, change it in Settings",
        )

    def _began(self, step: float) -> int:
        """The first day of a rise: where the fall got steeper, or the first day since the
        appliances were switched when it was as steep from the start."""
        here = self._present()
        runs = here._runs(step)
        last = runs[-1][-1][0]
        first = last - MEASURE_DAYS
        bend = _bend(runs, first, last)
        if bend is not None:
            before = _line(runs, first, bend - 1, step)
            after = _line(runs, bend, last, step, quick=True)
            if before is None or after is None or after.rate - before.rate > OTHER_RISE_LPD:
                return bend
        return here.days[0].day

    # --- persistence ---------------------------------------------------------------

    def dump(self) -> dict[str, Any]:
        return {
            "readings": [list(r) for r in self.readings],
            "source": self.source,
            "first_at": self.first_at,
            "level": self.level,
            "level_at": self.level_at,
            "steps": list(self.steps),
            "days": [
                [d.day, d.level, d.firing_h, d.whole, d.jump, d.still, d.drawn] for d in self.days
            ],
            "refills": [[r.at, r.before, r.after, r.day, r.moved] for r in self.refills],
            "drops": [[r.at, r.before, r.after, r.day, r.moved] for r in self.drops],
            "refilled": self.jumped,
            "low": self.low,
            "above": self.above,
            "rise": [getattr(self.rise, k) for k in Rise.__slots__] if self.rise else None,
            "last_use": _dump_use(self.last_use),
            "changed_at": self.changed_at,
            "since": self.since,
            "rising": list(self.rising) if self.rising else None,
            "draw": [getattr(self.draw, k) for k in Draw.__slots__] if self.draw else None,
            "weights": [list(v) for v in self.weights],
            "version": DUMP_VERSION,
        }

    @classmethod
    def restore(cls, data: Any) -> Tank:
        """A saved tank, or an empty one when the saved data is not usable."""
        if not isinstance(data, dict):
            return cls()
        # 1.2 saved the median of the last readings at midnight as the day's level, which is
        # up to a sensor step out: enough for a first rate, but not to fit new days with. Its
        # firing hours and refills are good.
        old = "version" not in data
        try:
            days = {
                int(d): TankDay(
                    int(d),
                    _num(lv, None, MAX_LITRES),
                    _num(fh, None, HOURS_MAX),
                    bool(w),
                    bool(j),
                    bool(more[0]) if more else False,
                    _num(more[1], 1.0, 1.0) if len(more) > 1 else 1.0,  # from version 3
                )
                for d, lv, fh, w, j, *more in data.get("days") or []
            }
            source = data.get("source")
            tank = cls(
                readings=sorted(
                    (at, _num(v, 0.0))
                    for a, v in data.get("readings") or []
                    if (at := saved_time(a)) is not None
                ),
                source=None if source is None else str(source),
                first_at=saved_time(data.get("first_at")),
                level=_num(data.get("level")),
                level_at=saved_time(data.get("level_at")),
                steps=[_num(s, 0.0) for s in (data.get("steps") or [])[-STEPS_KEPT:]],
                days=[days[d] for d in sorted(days)[-DAYS_KEPT:]],
                refills=_jumps(data.get("refills"))[-JUMPS_KEPT:],
                drops=_jumps(data.get("drops"))[-JUMPS_KEPT:],
                jumped=bool(data.get("refilled")),
                low=bool(data.get("low")),
                above=bool(data.get("above")),
                rise=_load_rise(data.get("rise"), max(days, default=0)),
                last_use=_load_use(data.get("last_use")),
                changed_at=_num(data.get("changed_at")),
                since=None if data.get("since") is None else int(data["since"]),
                rising=tuple(int(v) for v in data["rising"]) if data.get("rising") else None,
                draw=_load_draw(data.get("draw")),
                weights=[
                    (_num(a, 0.0), _num(v, 1.0, 1.0))
                    for a, v in (data.get("weights") or [])[-WEIGHTS_KEPT:]
                ],
            )
            if old:
                tank.last_use = _first_rate(tank.days)
                for d in tank.days:
                    d.level = None
        except (TypeError, ValueError, OverflowError, LookupError):
            return cls()
        if tank.level is not None and not 0 <= tank.level <= MAX_LITRES:
            return cls()
        if tank.readings:
            tank._prune(tank.readings[-1][0])
        if any(d.whole and d.firing_h is None for d in tank.days):
            return cls()
        if tank.rising is not None and len(tank.rising) != 2:
            tank.rising = None
        if tank.level is None and tank.readings:  # saved by 1.2 or earlier
            tank._set_level(tank.readings[-1][0], limits(TankConfig()))
        if tank.level is None or tank.level_at is None:
            tank.level = tank.level_at = None
        if tank.first_at is None and data.get("first_at") is not None and tank.days:
            tank.first_at = (tank.days[0].day - EPOCH_DAY) * DAY_S
        return tank


def _num(v: Any, default: float | None = None, most: float | None = None) -> float | None:
    """A saved number, or `default` for a missing one. Raises when it isn't one. With `most`
    it is brought to between 0 and that, as what is saved can have been changed by hand."""
    if v is None:
        return default
    v = float(v)
    if not math.isfinite(v):
        raise ValueError("not a number")
    return v if most is None else min(max(v, 0.0), most)


def saved_time(v: Any) -> float | None:
    """A saved wall-clock time, or None for one that no clock gives."""
    at = _num(v)
    return at if at is not None and 0 <= at <= LATEST_S else None


def _load_rise(saved: Any, last: int) -> Rise | None:
    """`Rise`. Version 2 saved when it was found and the usual draw before it; the next
    tick works the rest out from the days."""
    if not saved:
        return None
    if len(saved) == 2:
        at, full = saved
        return Rise(_num(at, 0.0), _num(full, 0.0, RATE_LIMIT_LPD), OTHER_RISE_LPD, 1.0, last)
    at, full, extra, weight, day = saved
    full, extra = (_num(v, 0.0, RATE_LIMIT_LPD) for v in (full, extra))
    return Rise(_num(at, 0.0), full, extra, _num(weight, 1.0, 1.0), int(day))


def _load_draw(saved: Any) -> Draw | None:
    if not saved:
        return None
    *litres, usual = saved
    mid, low, high = (_num(v, 0.0, RATE_LIMIT_LPD) for v in litres)
    return Draw(mid, low, high, _num(usual, None, RATE_LIMIT_LPD))


def mean_over(changes: list[tuple[float, float]], start: float, end: float, before: float) -> float:
    """The mean from `start` to `end` of something that took each value from its time on,
    and `before` until the first."""
    total, at, value = 0.0, start, before
    for t, new in changes:
        if t >= end:
            break
        if t > at:
            total += value * (t - at)
            at = t
        value = new
    return (total + value * (end - at)) / (end - start) if end > start else value


def _margin(litres: float) -> float:
    """How much more than `litres` a day is more than weather or a bad guess."""
    return max(OTHER_RISE_LPD, CHANGE_SHARE * litres)


def _first_rate(days: list[TankDay]) -> Use | None:
    """A rate from the daily levels 1.2 saved, with a sensor step over the days added to
    its range. They move by whole steps, so only the refills 1.2 saw split them."""
    step = DEFAULT_RESOLUTION_L
    runs: list[Run] = [[]]
    for d in days:
        if d.jump:
            runs.append([])
        if d.level is not None:
            runs[-1].append((d.day, d.level, 0.0))
    runs = [r for r in runs if r]
    last = runs[-1][-1][0] if runs else 0
    line = _line(runs, last - MEASURE_DAYS, last, step)
    if line is None or line.days < PROVISIONAL_DAYS:
        return None
    half, drop = line.half + line.floor / FLOOR_STEPS, line.rate * line.days
    if drop < step:
        return None
    low, high = max(0.0, line.rate - half), line.rate + half
    return Use("provisional", line.rate, low, high, line.days, drop, line.first_day, line.last_day)


def _dump_use(use: Use | None) -> list | None:
    if use is None:
        return None
    return [use.rate, use.low, use.high, use.days, use.drop_l, use.first_day, use.last_day]


def _load_use(saved: Any) -> Use | None:
    if saved is None:
        return None
    rate, low, high, days, drop, first, last = saved
    rate, low, high = (_num(float(v), 0.0, RATE_LIMIT_LPD) for v in (rate, low, high))
    return Use("provisional", rate, low, high, int(days), float(drop), int(first), int(last))


def _held(
    readings: list[tuple[float, float]], now: float, most: float
) -> list[tuple[float, float]]:
    """(litres, seconds it stood within the window to `now`) of each reading. It stands
    until the next, and for `most` at the longest."""
    ends = [at for at, _ in readings[1:]] + [now]
    start = now - WINDOW_S
    spans = (
        (v, max(at, start), min(end, at + most))
        for (at, v), end in zip(readings, ends, strict=True)
    )
    return [(v, end - begin) for v, begin, end in spans if end > begin]


def _time_weighted(readings: list[tuple[float, float]], now: float, noise: float) -> float | None:
    """The level over the window to `now`, each reading standing until the next."""
    if len(readings) < MIN_READINGS:
        return None
    held = sorted(_held(readings, now, STAND_S))
    total = sum(s for _, s in held)
    if total <= 0:
        return None
    so_far, median = 0.0, held[-1][0]
    for v, s in held:
        so_far += s
        if so_far >= total / 2:
            median = v
            break
    near = [(v, s) for v, s in held if abs(v - median) <= noise]
    return sum(v * s for v, s in near) / sum(s for _, s in near)


def _line(runs: list[Run], first: int, last: int, step: float, quick: bool = False) -> Line | None:
    """The slope through the levels of days `first` to `last`, the same in every stretch.

    The median of the slopes between every two days of a stretch. `quick` fits least
    squares instead, which follows a change sooner and an odd day too. The range comes from
    how far all the levels stand off the line, odd days included, so a poor fit widens it."""
    parts = [[(x, v) for x, v, _ in r if first <= x <= last] for r in runs]
    parts = [p for p in parts if len(p) > 1]
    n = sum(map(len, parts))
    free = n - len(parts) - 1
    if free < 1:
        return None
    centred = []
    for p in parts:
        mx, mv = _mean([x for x, _ in p]), _mean([v for _, v in p])
        centred += [(x - mx, v - mv) for x, v in p]
    sxx = sum(x * x for x, _ in centred)
    if sxx <= 0:
        return None
    if quick:
        rate = -sum(x * v for x, v in centred) / sxx
    else:
        rate = statistics.median(
            (a - b) / (y - x)
            for p in parts
            for i, (x, a) in enumerate(p)
            for y, b in p[i + 1 :]
            if y > x
        )
    sigma = math.sqrt(sum((v + rate * x) ** 2 for x, v in centred) / free)
    # The length of one evenly spaced stretch that would fix the slope as well as these do.
    length = math.sqrt(12 * sxx / n)
    floor = FLOOR_STEPS * step / length
    half = max(_t95(free) * sigma / math.sqrt(sxx), floor)
    days = sum(p[-1][0] - p[0][0] for p in parts)
    return Line(rate, half, floor, sigma, sxx, days, parts[0][0][0], parts[-1][-1][0])


def _fall(runs: list[Run]) -> float:
    """Litres the level fell over the stretches."""
    return sum(r[0][1] - r[-1][1] for r in runs)


def _error(recent: Line, line: Line, sigma: float) -> float:
    """How far apart two slopes are by chance, or by the sensor's step, at the most."""
    chance = CHANGE_SE * sigma * math.sqrt(1 / recent.sxx + 1 / line.sxx)
    return max(chance, recent.floor)


def _differ(recent: Line, line: Line, sigma: float) -> bool:
    """Whether the last days' slope is clearly not the line's."""
    least = max(CHANGE_MIN_LPD, CHANGE_SHARE * line.rate, _error(recent, line, sigma))
    return abs(recent.rate - line.rate) > least


def _compare(
    runs: list[Run], line: Line, first: int, last: int, step: float
) -> tuple[tuple[Line, float] | None, list[tuple[Line, float]]]:
    """The last week's and fortnight's slopes, each with the scatter to judge it by, and
    the first of them that is clearly not `line`'s (over `first` to `last`)."""
    seen = []
    for days in (RECENT_DAYS, 2 * RECENT_DAYS):
        recent = _line(runs, last - days, last, step, quick=True)
        if recent is None or recent.days < days - 2 or recent.days >= line.days:
            continue
        before = _line(runs, first, last - days, step)
        seen.append((recent, min([recent.sigma, *([before.sigma] if before else [])])))
    return next(((n, s) for n, s in seen if _differ(n, line, s)), None), seen


def _bend(runs: list[Run], first: int, last: int) -> int | None:
    """The first whole day after the slope changed: where two slopes that meet fit best."""
    parts = [[(x, v) for x, v, _ in r if first <= x <= last] for r in runs]
    best: tuple[float, int] | None = None
    for c in range(first + 2, last - 2):
        rows = []
        for p in parts:
            if len(p) > 1:
                cut = [(min(x, c), max(0, x - c), v) for x, v in p]
                ma, mb, mv = (_mean([q[i] for q in cut]) for i in range(3))
                rows += [(a - ma, b - mb, v - mv) for a, b, v in cut]
        aa, bb, ab, ay, by = (
            sum(q[i] * q[j] for q in rows) for i, j in ((0, 0), (1, 1), (0, 1), (0, 2), (1, 2))
        )
        det = aa * bb - ab * ab
        if det <= 1e-9 * aa * bb:
            continue
        one, two = (ay * bb - by * ab) / det, (by * aa - ay * ab) / det
        off = sum((v - one * a - two * b) ** 2 for a, b, v in rows)
        if best is None or off < best[0]:
            best = (off, c + 1)
    return best[1] if best else None


def _t95(free: int) -> float:
    """Student's t for a 95 % range."""
    return T95[free - 1] if free <= len(T95) else 1.96 + 2.6 / free


def _burn_rate(runs: list[Run], step: float) -> tuple[float, float, float] | None:
    """(litres per firing hour, litres a day besides, the first's 95 % margin). None when
    there is too little to say, or the days' firing hours are too alike to tell the two
    apart.

    The other draw varies from day to day, and the levels add it up, so their scatter alone
    makes the margin far too small. It is at least what leaving out any one week does to
    the rate (a jackknife), and how far off the rate from day-to-day falls is."""
    found = _two_rates(runs, step)
    if found is None:
        return None
    rate, standing, margin = found
    weeks = sorted({x // 7 for r in runs for x, _, _ in r})
    if len(weeks) < FIT_MIN_WEEKS:
        return rate, standing, max(margin, rate)  # too few to check it by
    others = []
    for w in weeks:
        cut = [part for r in runs for part in _without_week(r, w) if len(part) > 1]
        left = _two_rates(cut, step)
        if left is not None:
            others.append(left[0])
    if len(others) < FIT_MIN_WEEKS:
        return rate, standing, max(margin, rate)
    middle = _mean(others)
    share = (len(others) - 1) / len(others)
    week = _t95(len(others) - 1) * math.sqrt(share * sum((o - middle) ** 2 for o in others))
    daily = _daily_rate(runs)
    return rate, standing, max(margin, week, abs(rate - daily) if daily is not None else 0.0)


def _without_week(run: Run, week: int) -> tuple[Run, Run]:
    return [p for p in run if p[0] // 7 < week], [p for p in run if p[0] // 7 > week]


def _daily_rate(runs: list[Run]) -> float | None:
    """Litres per firing hour from each day's fall against the hours burned in it."""
    falls = [
        (b[2] - a[2], a[1] - b[1])
        for r in runs
        for a, b in zip(r, r[1:], strict=False)
        if b[0] == a[0] + 1
    ]
    if len(falls) < 3:
        return None
    mh, mf = _mean([h for h, _ in falls]), _mean([f for _, f in falls])
    hh = sum((h - mh) ** 2 for h, _ in falls)
    return sum((h - mh) * (f - mf) for h, f in falls) / hh if hh > 1e-9 else None


def _two_rates(runs: list[Run], step: float) -> tuple[float, float, float] | None:
    """Least squares of the levels on the cumulative hours and the days."""
    rows: list[tuple[float, float, float]] = []
    for r in runs:
        md, mv, mh = (_mean([p[i] for p in r]) for i in range(3))
        rows += [(h - mh, d - md, mv - v) for d, v, h in r]  # the fall, not the level
    hh = sum(h * h for h, _, _ in rows)
    dd = sum(d * d for _, d, _ in rows)
    hd = sum(h * d for h, d, _ in rows)
    hy = sum(h * y for h, _, y in rows)
    dy = sum(d * y for _, d, y in rows)
    det = hh * dd - hd * hd
    free = len(rows) - len(runs) - 2
    if free < 1 or det <= 1e-6 * hh * dd:
        return None
    rate, standing = (hy * dd - dy * hd) / det, (dy * hh - hy * hd) / det
    if standing < 0:  # nothing puts oil back
        rate, standing = hy / hh, 0.0
    elif rate < 0:
        rate, standing = 0.0, dy / dd
    off = sum((y - rate * h - standing * d) ** 2 for h, d, y in rows) / free
    # A level is never better than a reading rounded to the sensor's step.
    sigma = max(math.sqrt(off), step / math.sqrt(12))
    return rate, standing, 1.96 * sigma * math.sqrt(dd / det)


def _rise_text(view: dict[str, Any], rise: Rise | None) -> tuple[str, str] | None:
    """(code, message) when oil goes that nothing explains."""
    shares, use = view["shares"], view["measured_use"]
    if rise is not None:
        name = shares["other_name"]
        what = (
            f"neither the boiler nor the {_lower(name)} explains"
            if name
            else ("the boiler doesn't explain")
        )
        text = (
            f"The oil tank is losing about {_about(rise.extra)} L a day that {what}. Check the "
            "tank and its pipes for a leak, and that nobody is taking oil"
        )
        if name and not shares["other_on"]:
            text += f". If the {_lower(name)} is back on, turn it on in Settings"
        return "oil.unexplained", text
    if use["trend"] != "up" or shares["other_up"] is not None or use["boiler_explains"]:
        return None
    boiler = shares["boiler_litres_per_day"]
    return (
        "oil.use_up",
        f"Oil use has gone up, to about {_about(use['litres_per_day'])} L a day from about "
        f"{_about(use['usual_litres_per_day'])} L. The boiler burns about {_about(boiler)} L of "
        "it. If nothing explains the rest, check for a leak"
        if boiler is not None
        else f"Oil use has gone up, to about {_about(use['litres_per_day'])} L a day from about "
        f"{_about(use['usual_litres_per_day'])} L. If nothing explains that, check for a leak",
    )


def _mismatch_text(view: dict[str, Any]) -> str | None:
    shares, rate = view["shares"], view["burn_rate"]
    tank, boiler = view["measured_use"]["litres_per_day"], shares["boiler_litres_per_day"]
    if view["mismatch"] == "faster" and not shares["other_name"]:
        return (
            f"The oil tank falls by about {_about(tank)} L a day, but the boiler burns about "
            f"{_about(boiler)} L. Another appliance may share the tank, such as a range cooker: "
            "if so, name it in Settings. If not, check for a leak"
        )
    if view["mismatch"] == "slower":
        return (
            f"The boiler should have burned about {_about(boiler)} L of oil a day, but the tank "
            "has fallen by much less. Check the nozzle rating and the tank sensor"
        )
    if rate["status"] == "mismatch":
        return (
            f"The oil tank falls by about {rate['litres_per_hour']:.1f} L for each hour the burner "
            "runs, which a burner this size can't do. Check the nozzle rating, the burner "
            "metering and the tank sensor"
        )
    return None


def is_low(view: dict[str, Any], was: bool) -> tuple[bool, int | None]:
    """Whether the oil is running low, and the days left that says so."""
    # While a step is pending the low figure counts it as a new rate: it may be a leak.
    left, pending = view["days_left_low"], view["measured_use"]["step_pending"]
    if left is None:
        left = view["days_left"]
    if left is not None:
        return left < (LOW_CLEAR_DAYS if was else LOW_DAYS) or (was and pending), left
    if view["days_left_high"] is not None and view["days_left_high"] < LOW_DAYS:
        return True, view["days_left_high"]
    return was, None


def _lower(name: str) -> str:
    """An appliance's name inside a sentence. An abbreviation keeps its capitals."""
    return name[0].lower() + name[1:] if name[1:2].islower() else name


def low_text(view: dict[str, Any]) -> str:
    low, high, usual = view["days_left_low"], view["days_left_high"], view["days_left"]
    fell = view["measured_use"]["step_direction"] == "down"
    if fell and None not in (low, usual) and usual >= LOW_DAYS:
        return (
            "The oil level fell faster than usual. If that carries on there are about "
            f"{low} days left. If it was a one-off, about {usual}. Radiate will know in a "
            "day or two"
        )
    if low is None and view["days_left"] is None:
        left = "at most " + (f"{high} days left" if high is not None else "a few weeks left")
    elif low is None:
        left = f"about {view['days_left']} days left, counting only the boiler's use"
    elif high is None or high == low:
        left = f"about {low} days left"
    else:
        left = f"{low} to {high} days left"
    return f"Oil is running low: {left}. Order a delivery"


def _about(litres: float) -> str:
    """Whole litres above 1, so the message doesn't change with every reading."""
    return f"{litres:.0f}" if litres >= 1 else f"{litres:.1f}"


def _firing_hours(summary: dict) -> float | None:
    """A closed day's firing hours, heating plus store, or None unless all of it was seen
    and metered."""
    burner = summary.get("burner") or {}
    if summary.get("partial") or not burner.get("metered") or summary.get("basis") != "firing":
        return None
    total = summary.get("burner_hours_total")  # missing from 1.2's summaries
    if total is None:
        total = (summary.get("burner_hours") or 0.0) + (burner.get("store_hours") or 0.0)
    return float(total)


def recent_firing_hours(history: list[dict]) -> list[float]:
    """Firing hours (heating plus store) of the last `USE_DAYS` whole metered days."""
    return [h for s in history[-USE_DAYS:] if (h := _firing_hours(s)) is not None]


def _jump(j: Jump, iso: Callable[[float], str], change: str) -> dict[str, Any]:
    return {
        "at": iso(j.at),
        "before_litres": round(j.before),
        "after_litres": round(j.after),
        change: abs(round(j.after - j.before)),
    }


def _jumps(saved: Any) -> list[Jump]:
    found = []
    for at, before, after, *rest in saved or []:
        day, moved = (*rest, None, None)[:2]
        before, after = _num(before, 0.0), _num(after, 0.0)
        if (at := saved_time(at)) is not None:
            found.append(Jump(at, before, after, None if day is None else int(day), bool(moved)))
    return found


def _mean(values: list[float]) -> float:
    return sum(values) / len(values)


def _r(v: float | None, places: int = 2) -> float | None:
    return round(v, places) if v is not None else None


def _whole(v: float | None) -> int | None:
    return round(v) if v is not None else None
