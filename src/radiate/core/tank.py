"""The oil tank: the measured level, refills, days left and the learned burn rate.

Pure: the caller passes wall-clock seconds. Readings come from a tank-level sensor
through Home Assistant (`POST /api/v1/oil-tank`). The sensor is untrusted: an
ultrasonic sender resolves about 1 cm (roughly 22 L in the reference tank) and sends
the odd wild reading, so:

- The level is the median of the readings in the last 24 hours, never one reading.
- A refill is `REFILL_RUN` readings in a row, all at least `REFILL_MIN_L` above the
  level and within `REFILL_AGREE_L` of each other. Two wild readings that disagree
  are noise, not a refill.
- The burn rate (litres per burner firing hour) is fitted at each local midnight from
  the day's level against the cumulative metered firing hours, over a run of whole
  metered days since the last refill. It is reported only after `FIT_MIN_DAYS` days
  and a fitted drop of `FIT_MIN_DROP_L`, and only within `RATE_MIN_LPH` to
  `RATE_MAX_LPH`. It is never applied: the nozzle rating stays what litres are counted
  from until the owner changes it.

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

WINDOW_S = 24 * 3600  # readings the level is the median of
MIN_READINGS = 3  # fewer in the window: no level
NOISE_L = 150.0  # a reading this far from the level counts as noisy
REFILL_MIN_L = 200.0
REFILL_AGREE_L = 60.0
REFILL_RUN = 3
STALE_S = 6 * 3600  # no reading for this long: the level is stale
MAX_LITRES = 100_000.0
FIT_MIN_DAYS = 21
FIT_MIN_DROP_L = 110.0  # about 5 x the sender's resolution in the reference tank
RATE_MIN_LPH = 0.2
RATE_MAX_LPH = 5.0
USE_DAYS = 7  # recent daily use: the mean of up to this many whole metered days
DAYS_KEPT = 120
REFILLS_KEPT = 10


@dataclass(slots=True)
class TankDay:
    """One closed local day: the level at its close and the burner's firing hours.

    `whole`: Radiate saw all of the day with the burner metered, so `firing_h` is the
    day's real firing time (heating plus hot-water store). `refill`: a refill happened
    during the day. Either breaks a burn-rate run; the day can still be its first point.
    """

    day: int
    level: float | None
    firing_h: float | None
    whole: bool
    refill: bool = False


@dataclass(slots=True)
class Refill:
    at: float
    before: float
    after: float


@dataclass(slots=True)
class Fit:
    status: str  # waiting, learning, implausible, learned
    lph: float | None = None
    days: int = 0
    drop_l: float = 0.0


@dataclass(slots=True)
class Tank:
    readings: list[tuple[float, float]] = field(default_factory=list)  # (at, litres)
    source: str | None = None
    first_at: float | None = None  # first reading ever taken
    days: list[TankDay] = field(default_factory=list)  # oldest first
    refills: list[Refill] = field(default_factory=list)  # oldest first
    refilled: bool = False  # a refill since the last day closed

    # --- readings -----------------------------------------------------------------

    def report(self, litres: float, at: float, now: float, source: str | None) -> bool:
        """Take a reading. Returns False when it was ignored (a repeat, out of order,
        too old or implausible). A time in the future counts as now."""
        if not math.isfinite(litres) or not 0.0 <= litres <= MAX_LITRES:
            return False
        at = min(at, now)
        if at < now - WINDOW_S:
            return False
        if self.readings and at <= self.readings[-1][0]:
            return False  # the heartbeat repeating a reading, or out of order
        self.source = source
        if self.first_at is None:
            self.first_at = at
        self.readings.append((at, float(litres)))
        self._prune(now)
        self._detect_refill()
        return True

    def forget(self) -> None:
        """The entity was cleared: drop the readings, keep what was learned."""
        self.readings.clear()
        self.source = None

    def _prune(self, now: float) -> None:
        cutoff = now - WINDOW_S
        self.readings = [r for r in self.readings if r[0] >= cutoff]

    def level(self, now: float | None = None) -> float | None:
        """The median of the readings in the window, or None with too few."""
        values = [v for at, v in self.readings if now is None or at >= now - WINDOW_S]
        if len(values) < MIN_READINGS:
            return None
        return float(statistics.median(values))

    def _detect_refill(self) -> None:
        if len(self.readings) < REFILL_RUN + MIN_READINGS:
            return
        run = [v for _, v in self.readings[-REFILL_RUN:]]
        before = statistics.median(v for _, v in self.readings[:-REFILL_RUN])
        if min(run) - before < REFILL_MIN_L or max(run) - min(run) > REFILL_AGREE_L:
            return
        tail = self.readings[-REFILL_RUN:]
        after = float(statistics.median(run))
        self.refills = [*self.refills, Refill(tail[0][0], float(before), after)][-REFILLS_KEPT:]
        self.readings = tail  # the window starts again at the new level
        self.refilled = True

    # --- days and the burn rate ----------------------------------------------------

    def close_day(self, summary: dict, now: float) -> None:
        """A local day closed (an accounting summary, `radiate.core.accounting`)."""
        burner = summary.get("burner") or {}
        whole = (
            not summary.get("partial")
            and bool(burner.get("metered"))
            and summary.get("basis") == "firing"
        )
        firing_h = None
        if whole:
            firing_h = float(summary.get("burner_hours") or 0.0) + float(
                burner.get("store_hours") or 0.0
            )
        day = TankDay(summary.get("day", 0), self.level(now), firing_h, whole, self.refilled)
        self.days = [*self.days, day][-DAYS_KEPT:]
        self.refilled = False

    def fit(self) -> Fit:
        """Litres per firing hour from the latest run of whole days (module docstring)."""
        run: list[TankDay] = []
        for d in reversed(self.days):
            run.append(d)
            if d.refill or not d.whole:
                break  # the day can be the run's first point, its hours not counted
        run.reverse()
        if not run:
            return Fit("waiting")
        points: list[tuple[float, float]] = []
        hours = 0.0
        for i, d in enumerate(run):
            if i > 0:
                hours += d.firing_h or 0.0
            if d.level is not None:
                points.append((hours, d.level))
        days = len(run) - 1
        if len(points) < 2:
            return Fit("learning", days=days)
        mh = sum(h for h, _ in points) / len(points)
        ml = sum(v for _, v in points) / len(points)
        var = sum((h - mh) ** 2 for h, _ in points)
        if var == 0:
            return Fit("learning", days=days)
        rate = -sum((h - mh) * (v - ml) for h, v in points) / var
        drop = rate * (points[-1][0] - points[0][0])
        if days < FIT_MIN_DAYS or drop < FIT_MIN_DROP_L:
            return Fit("learning", days=days, drop_l=max(0.0, drop))
        if not RATE_MIN_LPH <= rate <= RATE_MAX_LPH:
            return Fit("implausible", round(rate, 3), days, drop)
        return Fit("learned", round(rate, 3), days, drop)

    # --- the view ------------------------------------------------------------------

    def view(
        self,
        now: float,
        history: list[dict],
        nozzle_lph: float | None,
        iso: Callable[[float], str],
    ) -> dict[str, Any]:
        """The tank for `state`: `history` is the ledger's closed days, oldest first."""
        level = self.level(now)
        last = self.readings[-1] if self.readings else None
        age = now - last[0] if last else None
        noisy = (
            sum(1 for _, v in self.readings if abs(v - level) > NOISE_L) if level is not None else 0
        )
        fit = self.fit()
        rate, rate_basis = (
            (fit.lph, "learned") if fit.status == "learned" else (nozzle_lph, "nozzle")
        )
        hours = recent_firing_hours(history)
        use = round(sum(hours) / len(hours) * rate, 2) if hours and rate else None
        days_left = round(level / use, 1) if level is not None and use else None
        refills = [
            {
                "at": iso(r.at),
                "before_litres": round(r.before),
                "after_litres": round(r.after),
                "added_litres": round(r.after - r.before),
            }
            for r in self.refills
        ]
        return {
            "source": self.source,
            "level_litres": round(level) if level is not None else None,
            "reading_litres": round(last[1]) if last else None,
            "measured_at": iso(last[0]) if last else None,
            "age_s": round(age) if age is not None else None,
            "stale": age is None or age > STALE_S,
            "readings": len(self.readings),
            "noisy_readings": noisy,
            # When the first reading came: there is no tank history before it.
            "measured_since": iso(self.first_at) if self.first_at is not None else None,
            "use_litres_per_day": use,
            "use_days": len(hours),
            "use_rate": rate_basis if use is not None else None,
            "days_left": days_left,
            "burn_rate": {
                "status": fit.status,
                "litres_per_hour": fit.lph,
                "nozzle_lph": nozzle_lph,
                "ratio": round(fit.lph / nozzle_lph, 3)
                if fit.status == "learned" and fit.lph and nozzle_lph
                else None,
                "days": fit.days,
                "days_needed": FIT_MIN_DAYS,
                "drop_litres": round(fit.drop_l),
                "drop_needed_litres": round(FIT_MIN_DROP_L),
            },
            "refills": refills,
            "last_refill": refills[-1] if refills else None,
        }

    # --- persistence ---------------------------------------------------------------

    def dump(self) -> dict[str, Any]:
        return {
            "readings": [list(r) for r in self.readings],
            "source": self.source,
            "first_at": self.first_at,
            "days": [[d.day, d.level, d.firing_h, d.whole, d.refill] for d in self.days],
            "refills": [[r.at, r.before, r.after] for r in self.refills],
            "refilled": self.refilled,
        }

    @classmethod
    def restore(cls, data: Any) -> Tank:
        """A saved tank, or an empty one when the saved data is not usable."""
        if not isinstance(data, dict):
            return cls()
        try:
            return cls(
                readings=[(float(a), float(v)) for a, v in data.get("readings") or []],
                source=data.get("source"),
                first_at=data.get("first_at"),
                days=[
                    TankDay(int(d), lv, fh, bool(w), bool(r))
                    for d, lv, fh, w, r in data.get("days") or []
                ],
                refills=[
                    Refill(float(a), float(b), float(c)) for a, b, c in data.get("refills") or []
                ],
                refilled=bool(data.get("refilled")),
            )
        except (TypeError, ValueError):
            return cls()


def recent_firing_hours(history: list[dict]) -> list[float]:
    """Firing hours (heating plus store) of the last `USE_DAYS` whole metered days."""
    hours = []
    for s in history[-USE_DAYS:]:
        burner = s.get("burner") or {}
        if s.get("partial") or not burner.get("metered") or s.get("basis") != "firing":
            continue
        hours.append(float(s.get("burner_hours") or 0.0) + float(burner.get("store_hours") or 0.0))
    return hours
