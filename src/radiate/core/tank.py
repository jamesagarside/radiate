"""The oil tank: the measured level, how fast it falls, days left and the boiler's share.

Pure: the caller passes wall-clock seconds. Readings come from a tank-level sensor
through Home Assistant (`POST /api/v1/oil-tank`). The sensor is untrusted: an
ultrasonic sender resolves about 1 cm (roughly 22 L in the reference tank) and sends
the odd wild reading, so:

- The level is worked out from the last 24 hours, never one reading. Each reading stands
  until the next (for a day at most), so a level the tank held for 17 hours counts for 17
  hours however few readings said so. The level is the time-weighted mean of the readings
  near the time-weighted median. With no new readings the last level is kept and marked
  stale, and days left count down at the measured rate.
- A refill, or a sudden drop, is readings that all stand well away from the level, agree
  with each other and hold for `JUMP_HOLD_S`. A repeat of a reading counts as a reading,
  so a wild one can come several times, but not for hours. One that goes back to where it
  was within `UNDO_S` was the sensor, and is undone. Oil used while there were no readings
  is not a sudden drop.
- Measured use is the slope of the daily levels (Theil-Sen, which resists odd days),
  whatever burned the oil and whether or not the burner was metered. A refill or a drop
  starts a new stretch of days, with its own starting level and the same slope, so the
  rate outlives it. The range comes from how far the levels scatter about the line. When
  the last week disagrees with the last four, only the days that agree with it are used,
  the range covers both, and use is provisional. Days left come from the measured rate.
  The boiler's metered use stands in only until there has been one, and only while the
  tank doesn't rule it out.
- Measured use less the boiler's metered use is what something else took: another
  appliance on the tank, or a leak. A rise above its own usual draw is reported.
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
from typing import Any

from .types import Reason, TankConfig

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
FLOOR_STEPS = 0.5  # a range is at least this many sensor steps over the days measured

OTHER_RECENT_DAYS = (14, 7)
OTHER_RISE_LPD = 1.5
OTHER_SE = 3.5
OTHER_BASE_WEEKS = 5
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
EPOCH_DAY = 719_163  # 1 January 1970 as a day label (`date.toordinal`)
DUMP_VERSION = 2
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


@dataclass(slots=True)
class Jump:
    """A refill or a sudden drop."""

    at: float
    before: float
    after: float
    day: int | None = None  # the first day closed after it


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
    """What something besides the boiler takes, in litres a day: lately and usually."""

    now: float
    usual: float
    up: bool  # clearly more than usual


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
    rise: tuple[float, float] | None = None  # `oil.other_use_up`: since, usual before it
    last_use: Use | None = None  # the last measured rate, for when there is none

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
            change = abs(litres - self.readings[-1][1])
            if STEP_MIN_L <= change < lim.noise:
                self.steps = [*self.steps, change][-STEPS_KEPT:]
        self.readings.append((at, litres))
        self._prune(now)
        if not self._off_level(now, lim):
            self._set_level(now, lim)
        return True

    def forget(self) -> None:
        """The entity was cleared: drop the readings and the level, keep the days and
        refills. The next entity may read differently, so its days are a new stretch."""
        self.readings.clear()
        self.steps.clear()
        self.source = self.level = self.level_at = None
        self.jumped = True
        self.low = False

    def stale(self, now: float) -> bool:
        return self.level_at is None or now - self.level_at > STALE_S

    def resolution(self, cfg: TankConfig) -> float:
        """The sensor's step: configured, or the smallest recent change in its readings."""
        return cfg.resolution_l or min(self.steps, default=DEFAULT_RESOLUTION_L)

    def _prune(self, now: float) -> None:
        """Keep the window, and the reading that still stood when it began."""
        cutoff = now - WINDOW_S
        inside = sum(1 for at, _ in self.readings if at >= cutoff)
        self.readings = self.readings[-max(inside + 1, MIN_READINGS) :]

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
        jump = Jump(at, base, after)
        if where > 0:
            self.refills = [*self.refills, jump][-JUMPS_KEPT:]
            self.low = False
        elif self.first_at is not None and at - self.first_at >= WINDOW_S:
            # On a sensor's first day it is as likely that the first readings were wild.
            self.drops = [*self.drops, jump][-JUMPS_KEPT:]
        return True

    def _undo(self, where: int, at: float, after: float, lim: Limits) -> bool:
        """Whether this jump takes the level back to where the last one left it. That was
        the sensor: the last jump is forgotten, with the daily levels since."""
        jumps = self.drops if where > 0 else self.refills
        if not jumps or at - jumps[-1].at > UNDO_S or abs(after - jumps[-1].before) > lim.agree:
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
        seen = not self.stale(now) and self._covered(now) >= DAY_COVERED_S
        day = TankDay(
            label, self.level if seen else None, firing_h, firing_h is not None, self.jumped
        )
        if self.days and self.days[-1].day == label:  # closed twice: the clock was set back
            before = self.days.pop()
            day.jump = day.jump or before.jump
            if day.level is None:
                day.level = before.level
            if not day.whole:
                day.firing_h, day.whole = before.firing_h, before.whole
        self.days = [*self.days, day][-DAYS_KEPT:]
        for j in (*self.refills, *self.drops):
            if j.day is None:
                j.day = label
        self.jumped = False
        use = self.use(cfg)
        if use.rate is not None and not use.carried:
            self.last_use = replace(use, status="provisional", trend=None, usual=None)

    def _make_room(self, label: int, now: float) -> bool:
        """Keep the days in order when the clock was wrong. Returns False for a day that
        doesn't belong: closed by a clock that has since been put right."""
        if not self.days or label >= self.days[-1].day:
            return True
        if abs(now / 86400 + EPOCH_DAY - label) > 3 and self.days[-1].day - label > 3:
            return False
        self.days = [d for d in self.days if d.day <= label]
        return True

    def _runs(self, step: float, keep: Callable[[TankDay], bool] = lambda d: True) -> list[Run]:
        """The daily levels as (day, level, cumulative firing hours at midday), in
        stretches that one line can go through: a new one starts at a refill or a drop, at
        a top-up too small to be a refill, and after a day that `keep` leaves out."""
        runs: list[Run] = [[]]
        hours, topped = 0.0, self._top_ups(step)
        for d in self.days:
            if d.jump or d.day in topped:
                runs.append([])
            if not keep(d):
                runs.append([])
                continue
            h = d.firing_h or 0.0
            if d.level is not None:
                runs[-1].append((d.day, d.level, hours + h / 2))
            hours += h
        return [r for r in runs if r]

    def _top_ups(self, step: float) -> set[int]:
        """Days whose level, and the next day's, is more than a sensor step above both days
        before. One odd day, high or low, isn't that."""
        known = [d for d in self.days if d.level is not None]
        found = set()
        for i in range(1, len(known) - 1):
            before = max(d.level for d in known[max(0, i - 2) : i])
            if min(known[i].level, known[i + 1].level) - before > step:
                found.add(known[i].day)
        return found

    def use(self, cfg: TankConfig) -> Use:
        """How fast the tank falls (module docstring)."""
        step = self.resolution(cfg)
        runs = self._runs(step)
        if not runs:
            return self._carried(Use("waiting"))
        last = runs[-1][-1][0]
        long = _line(runs, last - MEASURE_DAYS, last, step)
        if long is None or long.days < PROVISIONAL_DAYS:
            return self._carried(Use("waiting", days=long.days if long else 0))
        line, trend, usual, settled = long, None, None, True
        low, high = long.rate - long.half, long.rate + long.half
        seen = []
        for days in (RECENT_DAYS, 2 * RECENT_DAYS):
            recent = _line(runs, last - days, last, step, quick=True)
            if recent is None or recent.days < days - 2:
                continue
            before = _line(runs, last - MEASURE_DAYS, last - days, step)
            sigma = min([recent.sigma, *([before.sigma] if before else [])])
            seen.append((recent, sigma))
        changed = next(((n, s) for n, s in seen if _differ(n, long, s)), None)
        if changed is not None:
            recent, sigma = changed
            tries = (_line(runs, last - n, last, step) for n in SHORTER_DAYS)
            fits = (w for w in tries if w is not None and not _differ(recent, w, sigma))
            line = next(fits, recent)
            trend, usual = "up" if recent.rate > long.rate else "down", long.rate
            for w in (line, recent):
                low, high = min(low, w.rate - w.half), max(high, w.rate + w.half)
            settled = False
        else:
            # Too small a change to report still has to be in the range.
            for recent, sigma in seen:
                if abs(recent.rate - long.rate) > max(long.half, _error(recent, long, sigma)):
                    low, high, settled = min(low, recent.rate), max(high, recent.rate), False
        ends = {"days": line.days, "first_day": line.first_day, "last_day": line.last_day}
        if trend:
            ends |= {"trend": trend, "usual": usual}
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
        return Use("measured" if measured else "provisional", rate, low, high, drop_l=drop, **ends)

    def _carried(self, use: Use) -> Use:
        """The last measured rate, when the latest days can't give one."""
        was = self.last_use
        if was is None:
            return use
        return replace(was, carried=True)

    def other(self, cfg: TankConfig, lph: float | None) -> Other | None:
        """What something besides the boiler takes: over the last week or two, and usually
        (over all the days kept before that). None when there is too little to say."""
        if not lph:
            return None
        step = self.resolution(cfg)
        runs = self._runs(step)
        if not runs:
            return None
        last = runs[-1][-1][0]
        found = None
        for days in OTHER_RECENT_DAYS:
            split = last - days
            line = _line(runs, split, last, step, quick=True)
            # A week apart, so that one day's error in the level matters little.
            weeks = [
                (a[1] - b[1]) / 7 - _mean(burned) * lph
                for r in runs
                for i, a in enumerate(r)
                for b in r[i + 1 :]
                if b[0] - a[0] == 7 and b[0] <= split and (burned := self._hours(a[0], b[0]))
            ]
            burned = self._hours(split, last)
            if line is None or line.days < days - 2 or len(weeks) < OTHER_BASE_WEEKS:
                continue
            if len(burned) < MISMATCH_DAYS:
                continue
            now, usual = line.rate - _mean(burned) * lph, statistics.median(weeks)
            # How much a week differs from the next anyway, and a longer stretch from it.
            spread = 1.4826 * statistics.median(abs(w - usual) for w in weeks)
            chance = math.hypot(line.sigma / math.sqrt(line.sxx), spread * math.sqrt(7 / days))
            need = max(OTHER_RISE_LPD, CHANGE_SHARE * usual, OTHER_SE * chance, line.floor)
            found = Other(now, usual, now - usual > need)
            if found.up:
                break
        return found

    def _boiler_explains(self, use: Use, lph: float | None) -> bool | None:
        """Whether the boiler's own use accounts for most of a change in `use`."""
        if use.trend is None or use.rate is None or use.usual is None or not lph:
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
        days = sum(1 for d in self.days if d.whole)
        if not days:
            return Fit("waiting")
        drop = sum(max(0.0, r[0][1] - r[-1][1]) for r in self._runs(step))
        found = _burn_rate([r for r in self._runs(step, lambda d: d.whole) if len(r) > 1], step)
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
        if rate is None:
            rate, basis, days = lately, lph_basis, len(recent)
            ruled_out = use.high is not None and not use.low <= (rate or 0.0) <= use.high
            if not rate or ruled_out:
                rate = None
        usable = None if level is None else max(0.0, level - cfg.reserve_l)
        # Without readings the tank still empties.
        stale = self.stale(now)
        unseen = (now - self.level_at) / 86400 if stale and self.level_at is not None else 0.0

        def days_at(litres_a_day: float | None, most: float = math.inf) -> int | None:
            if usable is None or not litres_a_day:
                return None
            left = max(0.0, usable / litres_a_day - unseen)
            return round(left) if left <= most else None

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
                # Whether the boiler's metered use accounts for the trend.
                "boiler_explains": self._boiler_explains(use, lph),
            },
            # The rate days left were worked out from, and where it came from.
            "use_litres_per_day": _r(rate),
            "use_days": days,
            "use_rate": basis if rate is not None else None,
            "days_left": days_at(rate),
            "days_left_low": days_at(use.high) if measured else None,
            "days_left_high": days_at(use.low, DAYS_LEFT_MAX) if measured else None,
            "shares": {
                "boiler_litres_per_day": _r(share),
                "other_litres_per_day": _r(max(0.0, use.rate - boiler)) if compared else None,
                "other_low": _r(max(0.0, use.low - boiler)) if compared else None,
                "other_high": _r(max(0.0, use.high - boiler)) if compared else None,
                "boiler_ratio": _r(boiler / use.rate) if compared else None,
                "other_name": cfg.other_consumer,
                # The whole metered days the boiler's use is the mean of.
                "boiler_days": len(same) if boiler is not None else len(recent),
                # The last week or two against all the days before, and whether that is
                # clearly a rise. None with too few days to compare.
                "other_recent_litres_per_day": _r(max(0.0, other.now)) if other else None,
                "other_usual_litres_per_day": _r(max(0.0, other.usual)) if other else None,
                "other_up": other.up if other else None,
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
        runs = self._runs(step)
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
        left = view["days_left_low"]
        if left is None:
            left = view["days_left"]
        self.low = left is not None and left < (LOW_CLEAR_DAYS if self.low else LOW_DAYS)
        if self.low:
            found.append(Reason("oil.low", _low_text(view), None, {"days_left": left}))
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
        text = _rise_text(view, self._risen(view, now))
        if text is not None:
            found.append(Reason(*text))
        text = _mismatch_text(view)
        if text is not None:
            found.append(Reason("oil.accounting_mismatch", text))
        return found

    def _risen(self, view: dict[str, Any], now: float) -> float | None:
        """What something besides the boiler usually took, while it takes clearly more. It
        is kept from when the rise was found: as the days go by, a leak that goes on would
        become the usual."""
        shares = view["shares"]
        lately = shares["other_recent_litres_per_day"]
        if shares["other_up"] and self.rise is None:
            self.rise = (now, shares["other_usual_litres_per_day"])
        elif self.rise is not None and lately is not None and not shares["other_up"]:
            since, usual = self.rise
            over = lately - usual > max(OTHER_RISE_LPD, CHANGE_SHARE * usual)
            if not over or now - since > OTHER_HELD_S:
                self.rise = None
        return self.rise[1] if self.rise is not None and lately is not None else None

    # --- persistence ---------------------------------------------------------------

    def dump(self) -> dict[str, Any]:
        return {
            "readings": [list(r) for r in self.readings],
            "source": self.source,
            "first_at": self.first_at,
            "level": self.level,
            "level_at": self.level_at,
            "steps": list(self.steps),
            "days": [[d.day, d.level, d.firing_h, d.whole, d.jump] for d in self.days],
            "refills": [[r.at, r.before, r.after, r.day] for r in self.refills],
            "drops": [[r.at, r.before, r.after, r.day] for r in self.drops],
            "refilled": self.jumped,
            "low": self.low,
            "rise": list(self.rise) if self.rise else None,
            "last_use": _dump_use(self.last_use),
            "version": DUMP_VERSION,
        }

    @classmethod
    def restore(cls, data: Any) -> Tank:
        """A saved tank, or an empty one when the saved data is not usable."""
        if not isinstance(data, dict):
            return cls()
        # 1.2 saved the median of the last readings at midnight as the day's level, which is
        # up to a sensor step out. Its firing hours and refills are good.
        old = "version" not in data
        try:
            days = {
                int(d): TankDay(int(d), None if old else _num(lv), _num(fh), bool(w), bool(j))
                for d, lv, fh, w, j in data.get("days") or []
            }
            source = data.get("source")
            tank = cls(
                readings=sorted(
                    (_num(a, 0.0), _num(v, 0.0)) for a, v in data.get("readings") or []
                ),
                source=None if source is None else str(source),
                first_at=_num(data.get("first_at")),
                level=_num(data.get("level")),
                level_at=_num(data.get("level_at")),
                steps=[_num(s, 0.0) for s in data.get("steps") or []],
                days=[days[d] for d in sorted(days)],
                refills=_jumps(data.get("refills")),
                drops=_jumps(data.get("drops")),
                jumped=bool(data.get("refilled")),
                low=bool(data.get("low")),
                rise=tuple(_num(v, 0.0) for v in data["rise"]) if data.get("rise") else None,
                last_use=_load_use(data.get("last_use")),
            )
        except (TypeError, ValueError, OverflowError):
            return cls()
        if any(d.whole and d.firing_h is None for d in tank.days):
            return cls()
        if tank.rise is not None and len(tank.rise) != 2:
            tank.rise = None
        if tank.level is None and tank.readings:  # saved by 1.2 or earlier
            tank._set_level(tank.readings[-1][0], limits(TankConfig()))
        if tank.level is None or tank.level_at is None:
            tank.level = tank.level_at = None
        return tank


def _num(v: Any, default: float | None = None) -> float | None:
    """A saved number, or `default` for a missing one. Raises when it isn't one."""
    if v is None:
        return default
    v = float(v)
    if not math.isfinite(v):
        raise ValueError("not a number")
    return v


def _dump_use(use: Use | None) -> list | None:
    if use is None:
        return None
    return [use.rate, use.low, use.high, use.days, use.drop_l, use.first_day, use.last_day]


def _load_use(saved: Any) -> Use | None:
    if saved is None:
        return None
    rate, low, high, days, drop, first, last = saved
    rate, low, high = float(rate), float(low), float(high)
    if not all(map(math.isfinite, (rate, low, high))):
        raise ValueError("not a number")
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


def _error(recent: Line, line: Line, sigma: float) -> float:
    """How far apart two slopes are by chance, or by the sensor's step, at the most."""
    chance = CHANGE_SE * sigma * math.sqrt(1 / recent.sxx + 1 / line.sxx)
    return max(chance, recent.floor)


def _differ(recent: Line, line: Line, sigma: float) -> bool:
    """Whether the last days' slope is clearly not the line's."""
    least = max(CHANGE_MIN_LPD, CHANGE_SHARE * line.rate, _error(recent, line, sigma))
    return abs(recent.rate - line.rate) > least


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


def _rise_text(view: dict[str, Any], usual: float | None) -> tuple[str, str] | None:
    """(code, message) when oil goes faster than it did."""
    shares, use = view["shares"], view["measured_use"]
    if usual is not None:
        now = shares["other_recent_litres_per_day"]
        what = shares["other_name"] or "Something other than the boiler"
        return (
            "oil.other_use_up",
            f"{what} now takes about {_about(now)} L of oil a day, up from about "
            f"{_about(usual)} L. If nothing explains that, check for a leak",
        )
    if use["trend"] != "up" or shares["other_up"] is False or use["boiler_explains"]:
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


def _low_text(view: dict[str, Any]) -> str:
    low, high = view["days_left_low"], view["days_left_high"]
    if low is None:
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
    return [
        Jump(*(_num(v, 0.0) for v in j[:3]), int(j[3]) if len(j) > 3 and j[3] is not None else None)
        for j in saved or []
    ]


def _mean(values: list[float]) -> float:
    return sum(values) / len(values)


def _r(v: float | None, places: int = 2) -> float | None:
    return round(v, places) if v is not None else None


def _whole(v: float | None) -> int | None:
    return round(v) if v is not None else None
