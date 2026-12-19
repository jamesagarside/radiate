"""The oil tank: the measured level, how fast it falls, days left and the boiler's share.

Pure: the caller passes wall-clock seconds. Readings come from a tank-level sensor
through Home Assistant (`POST /api/v1/oil-tank`). The sensor is untrusted: an
ultrasonic sender resolves about 1 cm (roughly 22 L in the reference tank) and sends
the odd wild reading, so:

- The level is worked out from the last 24 hours, never one reading. Each reading stands
  until the next, so a level the tank held for 17 hours counts for 17 hours however few
  readings said so. The level is the time-weighted mean of the readings near the
  time-weighted median. With no new readings the last level is kept and marked stale.
- A refill, or a sudden drop, is readings that all stand well away from the level, agree
  with each other and hold for `JUMP_HOLD_S`. A repeat of a reading counts as a reading,
  so a wild one can come several times, but not for hours.
- Measured use is the slope of the daily levels since the last refill (Theil-Sen, which
  resists odd days), whatever burned the oil and whether or not the burner was metered.
  Its range comes from the sensor's step. Days left come from it. The boiler's metered
  use stands in only until there is one, and only while the tank doesn't rule it out.
- Measured use less the boiler's metered use is what something else took: another
  appliance on the tank, or a leak.
- The burn rate (litres per burner firing hour) is fitted to the daily levels against
  the cumulative firing hours and a constant draw a day, so a second appliance does not
  inflate it. A day that was not metered throughout is left out. It is never applied: the
  nozzle rating stays what litres are counted from until the owner changes it.

Nothing here makes a heating decision. Only live readings are taken: a reading older
than the last one, or older than the 24-hour window, is ignored, so there is no way to
backfill tank history the sensor never measured.
"""

from __future__ import annotations

import math
import statistics
from collections.abc import Callable
from dataclasses import dataclass, field
from typing import Any

from .types import Reason, TankConfig

WINDOW_S = 24 * 3600  # the level is worked out over this long
MIN_READINGS = 3  # fewer: no level yet
STALE_S = 6 * 3600  # no level worked out for this long: it is stale
MAX_LITRES = 100_000.0

# The sender's step and the tank the thresholds below were set on. `limits` scales them.
REFERENCE_CAPACITY_L = 2650.0
DEFAULT_RESOLUTION_L = 22.0
NOISE_L = 150.0  # a reading this far from the level is noisy; a sudden drop is as big
REFILL_MIN_L = 200.0
AGREE_L = 60.0  # readings of a refill or a drop agree this well
AGREE_MIN_L = 20.0  # a fine sensor still sees the oil settle after a delivery
JUMP_HOLD_S = 3 * 3600
STEPS_KEPT = 50  # recent changes between readings, for the sensor's step
STEP_MIN_L = 1.0

MEASURE_DAYS = 28
PROVISIONAL_DAYS = 3
PROVISIONAL_STEPS = 2
MEASURED_STEPS = 5
MEASURED_WITHIN = 0.2
RANGE_STEPS = 1.5  # how far the fall may be out over the whole fit, in sensor steps

FIT_MIN_DAYS = 21
FIT_MIN_STEPS = 5
FIT_WITHIN = 0.25  # the burn rate's 95 % margin, as a share of it
RATE_MIN_LPH = 0.2
RATE_MAX_LPH = 5.0

USE_DAYS = 7  # recent boiler use: the mean of up to this many whole metered days
MISMATCH_RATIO = 1.5
MISMATCH_MIN_LPD = 0.5
MISMATCH_DAYS = 3  # whole metered days needed to compare the boiler with the tank
LOW_DAYS = 21
LOW_CLEAR_DAYS = 24
DROP_ALERT_S = 3 * 24 * 3600
DAYS_KEPT = 120
JUMPS_KEPT = 10


@dataclass(frozen=True, slots=True)
class Limits:
    """The litre thresholds for this tank and sensor."""

    noise: float
    refill: float
    agree: float


def limits(cfg: TankConfig) -> Limits:
    """`NOISE_L` and `REFILL_MIN_L` scaled by capacity, `AGREE_L` by the sensor's step.
    A small tank's stay a few steps wide, or the sensor's own flicker would cross them."""
    size = (cfg.capacity_l or REFERENCE_CAPACITY_L) / REFERENCE_CAPACITY_L
    step = cfg.resolution_l or DEFAULT_RESOLUTION_L
    return Limits(
        noise=max(NOISE_L * size, 3 * step),
        refill=max(REFILL_MIN_L * size, 4 * step),
        agree=max(AGREE_L * step / DEFAULT_RESOLUTION_L, AGREE_MIN_L),
    )


@dataclass(slots=True)
class TankDay:
    """One closed local day: the level at its close and the burner's firing hours.

    The level is the mean of the 24 hours before the close, so it stands for midday.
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
        lim = limits(cfg or TankConfig())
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
        refills. The next entity may read differently, so fits start again from it."""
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

    def _off_level(self, now: float, lim: Limits) -> bool:
        """Whether the latest readings stand well away from the level. The level is then
        left alone, until they have agreed for long enough to be a refill or a drop."""
        base = self.level
        if base is None:
            return False

        def side(v: float) -> int:
            return 1 if v - base >= lim.refill else -1 if base - v >= lim.noise else 0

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
        self.readings = run  # the window starts again at the new level
        self._set_level(now, lim)
        self.jumped = True
        jump = Jump(run[0][0], base, float(statistics.median(v for _, v in run)))
        if where > 0:
            self.refills = [*self.refills, jump][-JUMPS_KEPT:]
            self.low = False
        elif self.first_at is not None and run[0][0] - self.first_at >= WINDOW_S:
            # On a sensor's first day it is as likely that the first readings were wild.
            self.drops = [*self.drops, jump][-JUMPS_KEPT:]
        return True

    # --- days ----------------------------------------------------------------------

    def close_day(self, summary: dict, now: float) -> None:
        """A local day closed (an accounting summary, `radiate.core.accounting`)."""
        firing_h = _firing_hours(summary)
        level = None if self.stale(now) else self.level
        day = TankDay(summary.get("day", 0), level, firing_h, firing_h is not None, self.jumped)
        self.days = [*self.days, day][-DAYS_KEPT:]
        self.jumped = False

    def _since_jump(self) -> list[TankDay]:
        """The days since the last refill or drop, that day first."""
        run: list[TankDay] = []
        for d in reversed(self.days):
            run.append(d)
            if d.jump:
                break
        run.reverse()
        return run

    def use(self, cfg: TankConfig) -> Use:
        """How fast the tank falls (module docstring)."""
        points = [(d.day, d.level) for d in self._since_jump() if d.level is not None]
        points = [p for p in points if p[0] >= points[-1][0] - MEASURE_DAYS]
        span = points[-1][0] - points[0][0] if points else 0
        if span < PROVISIONAL_DAYS or len(points) < 3:
            return Use("waiting", days=span)
        rate = statistics.median(
            (a - b) / (y - x) for i, (x, a) in enumerate(points) for y, b in points[i + 1 :]
        )
        # A level that wanders by more than the sensor's step says less than the step does.
        rest = [v + rate * x for x, v in points]
        middle = statistics.median(rest)
        scatter = 2 * 1.4826 * statistics.median(abs(r - middle) for r in rest)
        step = max(self.resolution(cfg), scatter)
        half = RANGE_STEPS * step / span
        ends = {"days": span, "first_day": points[0][0], "last_day": points[-1][0]}
        if rate + half <= 0:
            return Use("waiting", **ends)  # rising: a top-up too small to be a refill
        low, high, drop = max(0.0, rate - half), rate + half, max(0.0, rate * span)
        if drop < PROVISIONAL_STEPS * step:
            return Use("waiting", None, low, high, drop_l=drop, **ends)
        measured = drop >= MEASURED_STEPS * step or half <= MEASURED_WITHIN * rate
        return Use("measured" if measured else "provisional", rate, low, high, drop_l=drop, **ends)

    def fit(self, cfg: TankConfig, nozzle_lph: float | None = None) -> Fit:
        """Litres per firing hour, and the litres a day that don't follow the burner.

        Least squares over the whole metered days since the last refill. Each unbroken
        stretch of them has its own starting level, so a day left out breaks nothing."""
        step = self.resolution(cfg)
        stretches: list[list[tuple[float, float, float]]] = [[]]
        levels: list[float] = []
        days, hours, last = 0, 0.0, None
        for d in self._since_jump():
            if d.level is not None:
                levels.append(d.level)
            if d.jump or not d.whole:
                stretches.append([])
                continue
            if last is not None and d.day != last + 1:
                stretches.append([])
            last, days = d.day, days + 1
            h = d.firing_h or 0.0
            if d.level is not None:  # the level stands for midday: half the day's firing
                stretches[-1].append((hours + h / 2, float(d.day), d.level))
            hours += h
        if not days:
            return Fit("waiting")
        drop = max(0.0, levels[0] - levels[-1]) if levels else 0.0
        found = _burn_rate([s for s in stretches if len(s) > 1], step)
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
        noise = limits(cfg).noise
        noisy = sum(1 for _, v in self.readings if level is not None and abs(v - level) > noise)
        use, fit = self.use(cfg), self.fit(cfg, nozzle_lph)
        learned = fit.status == "learned"
        lph, lph_basis = (fit.lph, "learned") if learned else (nozzle_lph, "nozzle")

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

        def days_at(litres_a_day: float | None) -> int | None:
            return round(usable / litres_a_day) if usable is not None and litres_a_day else None

        measured = use.rate is not None
        share = boiler if boiler is not None else lately
        compared = measured and boiler is not None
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
            "stale": self.stale(now),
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
            },
            # The rate days left were worked out from, and where it came from.
            "use_litres_per_day": _r(rate),
            "use_days": days,
            "use_rate": basis if rate is not None else None,
            "days_left": days_at(rate),
            "days_left_low": days_at(use.high) if measured else None,
            "days_left_high": days_at(use.low) if measured else None,
            "shares": {
                "boiler_litres_per_day": _r(share),
                "other_litres_per_day": _r(max(0.0, use.rate - boiler)) if compared else None,
                "other_low": _r(max(0.0, use.low - boiler)) if compared else None,
                "other_high": _r(max(0.0, use.high - boiler)) if compared else None,
                "boiler_ratio": _r(boiler / use.rate) if compared else None,
                "other_name": cfg.other_consumer,
            },
            "mismatch": _mismatch(use, boiler, len(same)),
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

    def _metered_hours(self, use: Use) -> list[float]:
        """Firing hours of the whole metered days the tank was measured over."""
        if use.first_day is None or use.last_day is None:
            return []
        return [
            d.firing_h
            for d in self.days
            if d.whole and d.firing_h is not None and use.first_day <= d.day <= use.last_day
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
        text = _mismatch_text(view)
        if text is not None:
            found.append(Reason("oil.accounting_mismatch", text))
        return found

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
            "refills": [[r.at, r.before, r.after] for r in self.refills],
            "drops": [[r.at, r.before, r.after] for r in self.drops],
            "refilled": self.jumped,
            "low": self.low,
        }

    @classmethod
    def restore(cls, data: Any) -> Tank:
        """A saved tank, or an empty one when the saved data is not usable."""
        if not isinstance(data, dict):
            return cls()
        try:
            tank = cls(
                readings=[(float(a), float(v)) for a, v in data.get("readings") or []],
                source=data.get("source"),
                first_at=data.get("first_at"),
                level=data.get("level"),
                level_at=data.get("level_at"),
                steps=[float(s) for s in data.get("steps") or []],
                days=[
                    TankDay(int(d), lv, fh, bool(w), bool(j))
                    for d, lv, fh, w, j in data.get("days") or []
                ],
                refills=_jumps(data.get("refills")),
                drops=_jumps(data.get("drops")),
                jumped=bool(data.get("refilled")),
                low=bool(data.get("low")),
            )
        except (TypeError, ValueError):
            return cls()
        if tank.level is None and tank.readings:  # saved by 1.2 or earlier
            tank._set_level(tank.readings[-1][0], limits(TankConfig()))
        return tank


def _time_weighted(readings: list[tuple[float, float]], now: float, noise: float) -> float | None:
    """The level over the window to `now`, each reading standing until the next."""
    if len(readings) < MIN_READINGS:
        return None
    ends = [at for at, _ in readings[1:]] + [now]
    start = now - WINDOW_S
    held = sorted(
        (v, end - max(at, start))
        for (at, v), end in zip(readings, ends, strict=True)
        if end > max(at, start)
    )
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


def _burn_rate(
    stretches: list[list[tuple[float, float, float]]], step: float
) -> tuple[float, float, float] | None:
    """(litres per firing hour, litres a day besides, the first's 95 % margin) from
    stretches of (cumulative hours, day, level). None when the days' firing hours are too
    alike to tell the two apart."""
    rows: list[tuple[float, float, float]] = []
    for s in stretches:
        mh, md, mv = (_mean([p[i] for p in s]) for i in range(3))
        rows += [(h - mh, d - md, mv - v) for h, d, v in s]  # the fall, not the level
    hh = sum(h * h for h, _, _ in rows)
    dd = sum(d * d for _, d, _ in rows)
    hd = sum(h * d for h, d, _ in rows)
    hy = sum(h * y for h, _, y in rows)
    dy = sum(d * y for _, d, y in rows)
    det = hh * dd - hd * hd
    free = len(rows) - len(stretches) - 2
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


def _mismatch(use: Use, boiler: float | None, days: int) -> str | None:
    """Whether the tank and the boiler's metered use disagree by more than the sensor's
    step and the nozzle rating can explain."""
    if boiler is None or use.high is None or use.low is None or days < MISMATCH_DAYS:
        return None
    if use.rate is not None and use.low > max(MISMATCH_RATIO * boiler, boiler + MISMATCH_MIN_LPD):
        return "faster"
    if boiler > max(MISMATCH_RATIO * use.high, use.high + MISMATCH_MIN_LPD):
        return "slower"
    return None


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
    return float(summary.get("burner_hours") or 0.0) + float(burner.get("store_hours") or 0.0)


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
    return [Jump(float(a), float(b), float(c)) for a, b, c in saved or []]


def _mean(values: list[float]) -> float:
    return sum(values) / len(values)


def _r(v: float | None, places: int = 2) -> float | None:
    return round(v, places) if v is not None else None


def _whole(v: float | None) -> int | None:
    return round(v) if v is not None else None
