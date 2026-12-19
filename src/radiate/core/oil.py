"""What each thing that burns oil uses and costs: the boiler, a range cooker, and oil that
nothing explains (spec 5.6.2).

Pure: the caller passes wall-clock seconds. `radiate.core.tank` measures how fast the
tank falls and works out the appliances' draw; this module shares the litres out over
days and prices them. Nothing here makes a heating decision.

- `Switches`: when each appliance was turned off and on. It counts from when Radiate is
  told, as nothing on the tank shows the moment.
- A closed day keeps the boiler's metered litres, how long each appliance was on, and the
  price on that day. What the appliances took is worked out again for every day of the
  month at each close, because the draw gets better known and the tank has the last word.
- The month agrees with the tank. The litres first come from daily rates. Then the fall
  of the daily levels over each stretch without a refill is compared with them, and the
  difference is shared over the stretch's days, by how much of the appliances was on. The
  boiler's litres are metered and never change.
- While `oil.unexplained` is up, the appliances keep their usual draw from its first day,
  and the rest of the fall is `unexplained`.
- The parts add up to the tank's total, in litres and in money, to the last penny: totals
  are sums of the rounded parts.
- A day without burner metering has no split. Once the tank is measured, its rate gives
  that day's total, which is `unsplit`.
"""

from __future__ import annotations

import math
import re
from collections.abc import Callable, Iterable
from dataclasses import dataclass, field
from datetime import date
from typing import Any

from .accounting import EFFICIENCY, FALLBACK_OK_S, KWH_PER_LITRE
from .tank import DAY_S, MAX_LITRES, RATE_LIMIT_LPD, USE_DAYS, Tank, mean_over, saved_time
from .types import TankConfig

VERSION = 2
CHANGES_KEPT = 50  # of one appliance
MONTH_DAYS = 31
NO_LITRES = {"litres": None, "cost": None}
PRICE_MIN, PRICE_MAX = 0.001, 1000.0  # a litre, in any currency
CURRENCY = re.compile(r"^[A-Z]{3}$")
# Home Assistant sends its price every 15 minutes. Without one for this long it is stale.
PRICE_STALE_S = DAY_S
# More than a litre of oil costs, so probably in pence or cents. Currencies that aren't here
# have no such small unit, or Radiate doesn't know what is usual in them.
UNLIKELY_ABOVE = {
    **dict.fromkeys(("GBP", "EUR", "USD", "CHF", "CAD", "AUD", "NZD"), 10.0),
    **dict.fromkeys(("DKK", "NOK", "SEK"), 100.0),
}
ENDS = 3  # days averaged at each end of a stretch, so one day's error matters little


@dataclass(frozen=True, slots=True)
class Price:
    per_litre: float
    currency: str
    source: str  # home_assistant or config
    at: float | None = None
    entity: str | None = None  # where Home Assistant took it from

    @property
    def unlikely(self) -> bool:
        return self.per_litre > UNLIKELY_ABOVE.get(self.currency, math.inf)


@dataclass(slots=True)
class Switches:
    """When each appliance was turned off and on, oldest first. On before the first."""

    changes: dict[str, list[tuple[float, bool]]] = field(default_factory=dict)

    def on(self, aid: str) -> bool:
        changes = self.changes.get(aid)
        return changes[-1][1] if changes else True

    def at(self, aid: str) -> float | None:
        changes = self.changes.get(aid)
        return changes[-1][0] if changes else None

    def set(self, aid: str, on: bool, now: float) -> bool:
        """Turn one off or on. Returns whether that changed anything."""
        if on == self.on(aid):
            return False
        self.changes[aid] = [*self.changes.get(aid, []), (now, on)][-CHANGES_KEPT:]
        return True

    def share(self, aid: str, start: float, end: float) -> float:
        """The share of the time from `start` to `end` it was on."""
        return mean_over([(t, float(on)) for t, on in self.changes.get(aid, [])], start, end, 1.0)

    def weight(self, cfg: TankConfig) -> float:
        """The share of the appliances' draw that is on now (`Tank.follow`)."""
        parts = part_of(cfg)
        return sum(p for aid, p in parts.items() if self.on(aid)) if parts else 1.0

    def keep(self, ids: set[str]) -> None:
        """Forget appliances that are no longer named. One named again is on."""
        if not self.changes.keys() <= ids:
            self.changes = {aid: v for aid, v in self.changes.items() if aid in ids}

    def dump(self) -> dict[str, list]:
        return {aid: [list(c) for c in changes] for aid, changes in self.changes.items()}

    @classmethod
    def restore(cls, saved: Any) -> Switches:
        """Saved switches. One that can't be read counts as on. A time that can't be right
        counts as long ago."""
        found = cls()
        for aid, changes in saved.items() if isinstance(saved, dict) else ():
            try:
                read = [(saved_time(t) or 0.0, bool(on)) for t, on in changes[-CHANGES_KEPT:]]
            except (TypeError, ValueError, LookupError, OverflowError):
                continue
            if read:
                found.changes[str(aid)] = read
        return found


def part_of(cfg: TankConfig) -> dict[str, float]:
    """Each appliance's part of their total draw, by its rating."""
    total = cfg.rated_lpd
    if total is None:
        return {a.id: 1 / len(cfg.appliances) for a in cfg.appliances}
    return {a.id: a.rated_lpd / total for a in cfg.appliances}


@dataclass(slots=True)
class OilDay:
    """One closed local day."""

    day: int
    heating: float | None  # the boiler's litres; None when it was not metered
    hot_water: float | None
    on: dict[str, float]  # the share of the day each appliance was on
    price: float | None
    used: dict[str, float] | None = None  # litres by appliance; None: not known yet
    unexplained: float = 0.0
    tank: float | None = None  # litres, when the burner wasn't metered to share them out
    currency: str | None = None  # of the price

    @property
    def boiler(self) -> float | None:
        return None if self.heating is None else self.heating + (self.hot_water or 0.0)

    @property
    def known(self) -> bool:
        return self.tank is not None or (self.heating is not None and self.used is not None)


@dataclass(slots=True)
class Costs:
    """The closed days of the month, and the price Home Assistant last sent."""

    days: list[OilDay] = field(default_factory=list)  # oldest first, all in one month
    price: Price | None = None
    before: list[OilDay] = field(default_factory=list)  # the closed month before, as it ended

    def stale(self, now: float) -> bool:
        """Home Assistant has stopped sending its price, or sent it by a clock that has been
        put right since."""
        p = self.price
        return p is not None and p.at is not None and abs(now - p.at) > PRICE_STALE_S

    def current_price(self, cfg: TankConfig, now: float) -> Price | None:
        """Home Assistant's price, or the configured one when there is none or it is stale.
        A stale one is still used when no price is configured."""
        if cfg.price_per_litre is None or (self.price is not None and not self.stale(now)):
            return self.price
        return Price(cfg.price_per_litre, cfg.currency, "config")

    def set_price(self, price: Price | None) -> None:
        """A price from Home Assistant, or None to go back to the configured one."""
        self.price = price
        self._first_price(price)

    def _first_price(self, price: Price | None) -> None:
        """Days that closed before there was a price get the first one."""
        for d in self.days:
            if d.price is None and price is not None:
                d.price, d.currency = price.per_litre, price.currency

    def close(
        self,
        summary: dict[str, Any],
        tank: Tank,
        view: dict[str, Any],
        cfg: TankConfig,
        switches: Switches,
        start: float,
        end: float,
        lph: float | None,
    ) -> None:
        """A local day closed: `summary` is its accounting summary, and `start` and `end`
        its first and last second. `tank` has closed the day already."""
        label = int(summary.get("day", 0))
        if tank.days and tank.days[-1].day != label:
            return  # closed by a clock that has since been put right
        heating, hot_water = boiler_litres(summary, lph)
        price = self.current_price(cfg, end)
        day = OilDay(
            label,
            heating,
            hot_water,
            {a.id: round(switches.share(a.id, start, end), 4) for a in cfg.appliances},
            price.per_litre if price is not None else None,
            currency=price.currency if price is not None else None,
        )
        if heating is None:
            day.tank = view["measured_use"]["litres_per_day"]
        again = next((d for d in self.days if d.day == label), None)
        if again is not None and (again.boiler or 0.0) > (day.boiler or 0.0):
            day = again  # closed twice: the clock was set back
        if self.days and self.days[-1].day < _first_of_month(label):
            self.before = self.days
        self.days = _month([*(d for d in self.days if d.day < label), day])
        self._first_price(price)
        self.settle(tank, view, cfg, lph)

    def fill(
        self,
        history: Iterable[dict[str, Any]],
        tank: Tank,
        view: dict[str, Any],
        cfg: TankConfig,
        today: int,
        now: float,
        lph: float | None,
    ) -> None:
        """Start the month from closed days saved before costs were (`daily_history`). The
        appliances count as on, as nothing said otherwise."""
        price = self.current_price(cfg, now)
        days = {d.day: d for d in self.days}
        for s in history:
            label = int(s.get("day", 0))
            if label < today and _same_month(label, today) and label not in days:
                heating, hot_water = boiler_litres(s, lph)
                on = {a.id: 1.0 for a in cfg.appliances}
                days[label] = OilDay(label, heating, hot_water, on, None)
        self.days = _month([days[d] for d in sorted(days)])
        self._first_price(price)
        self.settle(tank, view, cfg, lph)

    def settle(self, tank: Tank, view: dict[str, Any], cfg: TankConfig, lph: float | None) -> None:
        """Share the tank's fall over the month's days (module docstring)."""
        full, extra, began = _draws(tank, view, cfg)
        parts = part_of(cfg)
        for d in self.days:
            d.unexplained = 0.0
            d.used = None if full is None else {}
        if full is None or not self.days:
            return
        if not cfg.appliances and not extra:
            return  # there is only the boiler, and it is metered
        metered = [d.boiler for d in self.days if d.boiler is not None]
        usual = sum(metered) / len(metered) if metered else 0.0
        weight = {d.day: sum(p * d.on.get(aid, 1.0) for aid, p in parts.items()) for d in self.days}
        boiler = {d.day: d.boiler for d in self.days}

        def rate(day: int) -> float:
            """Litres by the daily rates, for a day that was seen or not."""
            burned = boiler.get(day)
            litres = (usual if burned is None else burned) + full * weight.get(day, tank.weight)
            return litres + (extra if day >= began else 0.0)

        # Litres besides the boiler's on each day, to begin with and after the corrections.
        normal = {d.day: full * weight[d.day] for d in self.days}
        more = {d.day: extra if d.day >= began else 0.0 for d in self.days}
        # (first day, last day, litres the tank fell beyond the daily rates)
        off: list[tuple[int, int, float]] = []
        for s in _stretches(tank, cfg, self.days[0].day, self.days[-1].day):
            sound = [p for p in s if p[0] < began]
            before = _difference(sound, rate)
            off.append((s[0][0], sound[-1][0] if sound else s[0][0] - 1, before))
            if s[-1][0] >= began:  # the rest is the leak's, and so is the day it began
                off.append(
                    (
                        s[0][0] if s[0][0] >= began else int(began),
                        s[-1][0],
                        _difference(s, rate) - before,
                    )
                )
        for first, last, litres in off:
            leaking = first >= began
            span = [d.day for d in self.days if first <= d.day <= last]
            shares = {x: 1.0 if leaking else weight[x] for x in span}
            whole = sum(shares.values())
            for x in span if whole > 0 else ():
                into = more if leaking else normal
                into[x] = max(0.0, into[x] + litres * shares[x] / whole)
        for d in self.days:
            on = {aid: p * d.on.get(aid, 1.0) for aid, p in parts.items()}
            whole = sum(on.values())
            d.used = {aid: normal[d.day] * v / whole if whole else 0.0 for aid, v in on.items()}
            d.unexplained = more[d.day]

    def splits(self, cfg: TankConfig) -> dict[int, dict[str, Any]]:
        """The split of each closed day of the month that has one, for the daily history."""
        return {
            d.day: {"currency": d.currency, **_tally(cfg, [d]).split()}
            for d in self.days
            if d.known
        }

    # --- persistence ---------------------------------------------------------------

    def dump(self) -> dict[str, Any]:
        p = self.price
        return {
            "version": VERSION,
            "days": [[getattr(d, k) for k in OilDay.__slots__] for d in self.days],
            "before": [[getattr(d, k) for k in OilDay.__slots__] for d in self.before],
            "price": [getattr(p, k) for k in Price.__slots__] if p is not None else None,
        }

    @classmethod
    def restore(cls, data: Any, ids: set[str] | None = None) -> Costs | None:
        """What was saved, or None when it isn't usable. Figures are brought within what they
        can be, and only the appliances in `ids` are kept, when it's given."""
        try:
            if data["version"] not in (1, VERSION):  # 1 had no currency and no month before
                return None
            return cls(
                _load_days(data["days"], ids),
                _load_price(data.get("price")),
                _load_days(data.get("before") or [], ids),
            )
        except (TypeError, ValueError, LookupError, AttributeError, OverflowError):
            return None


def _load_days(saved: Any, ids: set[str] | None) -> list[OilDay]:
    days = {}

    def each(of: dict, most: float) -> dict[str, float]:
        return {str(k): _n(v, most) or 0.0 for k, v in of.items() if ids is None or k in ids}

    for day, heating, water, on, cost, used, unexplained, tank, *more in saved[-400:]:
        price, currency = _n(cost), more[0] if more else None
        if price is not None and not PRICE_MIN <= price <= PRICE_MAX:
            price = None
        days[int(day)] = OilDay(
            int(day),
            _n(heating, MAX_LITRES),
            _n(water, MAX_LITRES),
            each(on, 1.0),
            price,
            None if used is None else each(used, MAX_LITRES),
            _n(unexplained, MAX_LITRES) or 0.0,
            _n(tank, RATE_LIMIT_LPD),
            currency if price is not None and _is_currency(currency) else None,
        )
    return _month([days[d] for d in sorted(days)])


def _load_price(saved: Any) -> Price | None:
    """Home Assistant's price, or None when the API would refuse it. It is sent again
    within 15 minutes. With a time that can't be right it counts as an old one."""
    try:
        per_litre, currency, source, at, entity = saved
        per_litre, at = _n(per_litre), None if at is None else saved_time(at) or 0.0
    except (TypeError, ValueError, OverflowError):
        return None
    if per_litre is None or not PRICE_MIN <= per_litre <= PRICE_MAX or not _is_currency(currency):
        return None
    return Price(per_litre, currency, "home_assistant", at, entity and str(entity))


def _is_currency(v: Any) -> bool:
    return isinstance(v, str) and CURRENCY.match(v) is not None


def boiler_litres(summary: dict[str, Any], lph: float | None) -> tuple[float | None, float | None]:
    """(heating, hot water) of a day, or (None, None) when the burner was not metered.
    While both call, the litres are the heating's, so that the two add up."""
    burner = summary.get("burner") or {}
    hours = summary.get("burner_hours") or 0.0
    if not lph or not burner.get("metered"):  # relay time is not burner time
        return None, None
    heating = summary.get("litres")
    total = summary.get("litres_total")
    if heating is None:
        heating = hours * lph
    if total is None:  # a day saved by 1.2, or a learned rate
        water = burner.get("store_litres")
        total = heating + (water if water is not None else (burner.get("store_hours") or 0.0) * lph)
        both = summary.get("burner_hours_total")
        if both is not None:
            total = max(heating, both * lph)
    return float(heating), max(0.0, float(total) - float(heating))


def _draws(tank: Tank, view: dict[str, Any], cfg: TankConfig) -> tuple[float | None, float, float]:
    """(litres a day with every appliance on, litres a day nothing explains, its first
    day). The first is None while there is nothing to say it from."""
    if tank.rise is not None:
        return tank.rise.full if cfg.appliances else 0.0, tank.rise.extra, tank.rise.day
    if not cfg.appliances:
        # With nothing named, all of a fall that the boiler can't explain.
        left = view["shares"]["other_litres_per_day"]
        faster = view["mismatch"] == "faster" and left is not None
        return 0.0, left if faster else 0.0, -math.inf if faster else math.inf
    normal = tank.normal(cfg)
    return normal[0].mid if normal is not None else None, 0.0, math.inf


def _stretches(tank: Tank, cfg: TankConfig, first: int, last: int) -> list[list[tuple[int, float]]]:
    """The daily levels from `first` to `last` in stretches without a refill or a drop. The
    level on the day of one stands for the hours after it, so that day is left out."""
    days = {d.day for d in tank.days if first <= d.day <= last and not d.jump}
    found = [[(x, v) for x, v, _ in run if x in days] for run in tank.stretches(cfg)]
    return [s for s in found if len(s) > 1]


def _difference(stretch: list[tuple[int, float]], rate: Any) -> float:
    """Litres the tank fell over a stretch beyond what the daily rates give. A level stands
    for the middle of its day."""
    if len(stretch) < 2:
        return 0.0
    gone, day, left = 0.0, stretch[0][0], []
    for x, level in stretch:
        while day < x:
            gone += (rate(day) + rate(day + 1)) / 2
            day += 1
        left.append(level + gone)
    n = min(ENDS, len(left) // 2)
    return (sum(left[:n]) - sum(left[-n:])) / n


def figures(
    costs: Costs,
    tank: Tank,
    view: dict[str, Any],
    cfg: TankConfig,
    switches: Switches,
    today: dict[str, Any],
    history: list[dict[str, Any]],
    start: float,
    now: float,
    lph: float | None,
    iso: Callable[[float], str],
) -> dict[str, Any]:
    """`oil` for `state`. `view` is `Tank.view`, `today` the open day's accounting summary,
    `history` the closed ones, and `start` the local midnight the day began at."""
    price, stale = costs.current_price(cfg, now), costs.stale(now)
    per_litre = price.per_litre if price is not None else None
    parts = part_of(cfg)
    take = _take(tank, view, cfg)
    full, extra, _ = _draws(tank, view, cfg)
    if take is not None and take[3] == "measured":
        full = take[0] / tank.weight
    gone = max(0.0, now - start) / DAY_S
    label = int(today.get("day", 0))

    def a_day(heating: float | None, water: float | None, share: float, on: dict) -> OilDay:
        used = None if full is None else {i: full * p * on[i] * share for i, p in parts.items()}
        day = OilDay(label, heating, water, {}, per_litre, used, extra * share)
        day.currency = price.currency if price is not None else None
        if heating is None and view["measured_use"]["litres_per_day"] is not None:
            day.tank = view["measured_use"]["litres_per_day"] * share
        return day

    burned = boiler_litres(today, lph)
    metering = not costs.days or costs.days[-1].heating is not None  # as the last day closed
    if burned[0] is None and lph and metering and gone * DAY_S < FALLBACK_OK_S:
        burned = 0.0, 0.0  # the day is too young to have been metered
    open_day = a_day(
        *burned,
        gone,
        {a.id: switches.share(a.id, start, now) for a in cfg.appliances},
    )
    per_day = a_day(
        *_boiler_per_day(view, history, lph),
        1.0,
        {a.id: float(switches.on(a.id)) for a in cfg.appliances},
    )
    closed = [d for d in costs.days if _same_month(d.day, label) and d.day < label]
    first = _first_of_month(label)
    # The last closed month. Until the first day of this one closes, it is in `days`.
    ended = costs.days if costs.days and costs.days[-1].day < first else costs.before
    if ended and ended[-1].day >= first:
        ended = []  # the clock was set back
    start_of = _first_of_month(ended[-1].day) if ended else first
    # The last closed day, as in `accounting`: after an outage it can be further back.
    yesterday = next((d for d in reversed(costs.days) if d.day < label), None)
    usual = tank.draw.usual if tank.draw is not None else None

    def appliance(a: Any) -> dict[str, Any]:
        on, part = switches.on(a.id), parts[a.id]
        mid = low = high = basis = None
        if not on:
            mid = low = high = 0.0
        elif take is not None:
            *litres, basis = take
            mid, low, high = (v * part / tank.weight for v in litres)
        return {
            "id": a.id,
            "name": a.name,
            "kind": a.kind,
            "room_id": a.room,
            "on": on,
            "switched_at": iso(at) if (at := switches.at(a.id)) is not None else None,
            "litres_per_day": _r(mid),
            "low": _r(low),
            "high": _r(high),
            "basis": basis,
            "usual_litres_per_day": _r(usual * part) if usual is not None else None,
            "rated_litres_per_day": _r(a.rated_lpd),
            "efficiency": a.efficiency,
        }

    return {
        "price": None
        if price is None
        else {
            "per_litre": price.per_litre,
            "currency": price.currency,
            # The price in use: Home Assistant's, or the one in the configuration.
            "source": price.source,
            # When Home Assistant last sent its price, and whether that is over a day ago.
            "at": iso(costs.price.at) if costs.price and costs.price.at is not None else None,
            "stale": stale,
            # More than a litre of oil costs: it may be in pence.
            "unlikely": price.unlikely,
        },
        "appliances": [appliance(a) for a in cfg.appliances],
        "per_day": _tally(cfg, [per_day]).split(),
        "today": {"day": label, **_tally(cfg, [open_day]).split()},
        "yesterday": {
            "day": yesterday.day,
            "currency": yesterday.currency,
            **_tally(cfg, [yesterday]).split(),
        }
        if yesterday is not None and yesterday.known
        else None,
        "month": _a_month(cfg, first, label, closed, [open_day]),
        "last_month": _a_month(cfg, start_of, _first_of_month(start_of + 31), ended)
        if ended
        else None,
    }


def _a_month(
    cfg: TankConfig, first: int, end: int, closed: list[OilDay], now: Iterable[OilDay] = ()
) -> dict[str, Any]:
    """A month from `first` to before `end`: its closed days, and the open day so far.

    Amounts in two currencies don't add up, so after a change of currency the costs are only
    those of the days since. The litres are the whole month's."""
    known = [d for d in closed if d.known]
    days = [*known, *(d for d in now if d.known)]
    priced = [d for d in days if d.price is not None]
    currency = priced[-1].currency if priced else None
    other = [d.day for d in priced if None not in (d.currency, currency) and d.currency != currency]
    since = max(other) + 1 if other else None
    return {
        "from": date.fromordinal(first).isoformat(),
        # Closed days that are counted, and those before `end` that are not.
        "days": len(known),
        "days_missing": max(0, end - first - len(known)),
        "currency": currency,
        # The first day the costs count, when the currency changed during the month.
        "cost_from": date.fromordinal(since).isoformat() if since is not None else None,
        **_tally(cfg, days, since).split(),
    }


def unknown(cfg: TankConfig, switches: Switches) -> dict[str, Any]:
    """`oil` when it can't be worked out: what is on the tank, and no figures."""
    nothing = {"litres": None, "cost": None, "kwh": None}
    split = {
        "boiler": {**nothing, "heating": NO_LITRES, "hot_water": NO_LITRES},
        "appliances": {a.id: nothing for a in cfg.appliances},
        "unexplained": None,
        "unsplit": None,
        "tank": nothing,
    }
    figures = ("litres_per_day", "low", "high", "basis", "usual_litres_per_day")
    return {
        "price": None,
        "appliances": [
            {
                "id": a.id,
                "name": a.name,
                "kind": a.kind,
                "room_id": a.room,
                "on": switches.on(a.id),
                "switched_at": None,
                **dict.fromkeys(figures),
                "rated_litres_per_day": _r(a.rated_lpd),
                "efficiency": a.efficiency,
            }
            for a in cfg.appliances
        ],
        "per_day": split,
        "today": {"day": None, **split},
        "yesterday": None,
        "month": {
            "from": None,
            "days": 0,
            "days_missing": 0,
            "currency": None,
            "cost_from": None,
            **split,
        },
        "last_month": None,
    }


def _boiler_per_day(
    view: dict[str, Any], history: list[dict[str, Any]], lph: float | None
) -> tuple[float | None, float | None]:
    """The boiler's recent litres a day, for heating and for hot water."""
    total = view["shares"]["boiler_litres_per_day"]
    if total is None:
        return None, None
    recent = [v for s in history[-USE_DAYS:] if (v := boiler_litres(s, lph))[0] is not None]
    burned = sum(h + w for h, w in recent)
    water = total * sum(w for _, w in recent) / burned if burned else 0.0
    return total - water, water


def _take(
    tank: Tank, view: dict[str, Any], cfg: TankConfig
) -> tuple[float, float, float, str | None] | None:
    """(litres a day, low, high, basis) of the appliances that are on."""
    shares, w, normal = view["shares"], tank.weight, tank.normal(cfg)
    if not cfg.appliances or w <= 0:
        return None
    if tank.rise is not None:
        mid = w * tank.rise.full
        if normal is None:
            return mid, 0.0, mid, None
        draw, basis = normal
        return mid, min(mid, w * draw.low), max(mid, w * draw.high), basis
    if shares["other_litres_per_day"] is not None:
        measured = (shares[f"other_{k}"] for k in ("litres_per_day", "low", "high"))
        return *measured, "measured"
    if normal is None:
        return None
    draw, basis = normal
    return w * draw.mid, w * draw.low, w * draw.high, basis


@dataclass(slots=True)
class Tally:
    """Litres and money added up over days, each at its own price."""

    cfg: TankConfig
    litres: dict[str, float | None] = field(default_factory=dict)
    money: dict[str, float] = field(default_factory=dict)
    priced: bool = True
    days: int = 0

    def add(self, key: str, litres: float | None, price: float | None) -> None:
        if litres is None:
            return
        self.litres[key] = (self.litres.get(key) or 0.0) + litres
        self.money[key] = self.money.get(key, 0.0) + litres * (price or 0.0)

    def part(self, key: str, share: float | None = None) -> dict[str, float | None]:
        litres, money = _r(self.litres.get(key)), _r(self.money.get(key))
        out = {"litres": litres, "cost": money if self.priced else None}
        if share is not None:
            out["kwh"] = None if litres is None else round(litres * KWH_PER_LITRE * share, 1)
        return out

    def split(self) -> dict[str, Any]:
        heating, water = self.part("heating"), self.part("hot_water")
        boiler = _total([heating, water])
        kwh = boiler["litres"]
        boiler["kwh"] = None if kwh is None else round(kwh * KWH_PER_LITRE * EFFICIENCY, 1)
        others = {a.id: self.part(f"a:{a.id}", a.efficiency) for a in self.cfg.appliances}
        lost = self.part("unexplained") if self.litres.get("unexplained") else None
        # What the tank lost on days without metering: no one can say what took it.
        rest = self.part("tank") if "tank" in self.litres else None
        if rest is not None and len(self.litres) == 1:
            tank = {**rest, "kwh": None}
        else:
            tank = _total([boiler, *others.values(), *(p for p in (lost, rest) if p)])
            heat = [p["kwh"] for p in (boiler, *others.values())]
            tank["kwh"] = None if rest is not None or None in heat else round(sum(heat), 1)
        return {
            "boiler": {**boiler, "heating": heating, "hot_water": water},
            "appliances": others,
            "unexplained": lost,
            "unsplit": rest,
            "tank": tank,
        }


def _tally(cfg: TankConfig, days: list[OilDay], since: int | None = None) -> Tally:
    """The days added up. With `since`, the money is only that of the days from it on."""
    counted = [d for d in days if since is None or d.day >= since]
    t = Tally(cfg, priced=all(d.price is not None for d in counted) and bool(counted))
    for d in days:
        # The litres of the days before count, and their money doesn't.
        price = d.price if since is None or d.day >= since else None
        if d.tank is not None:
            t.add("tank", d.tank, price)
            continue
        t.add("heating", d.heating, price)
        t.add("hot_water", d.hot_water, price)
        for a in cfg.appliances:
            t.add(f"a:{a.id}", (d.used or {}).get(a.id, None if d.used is None else 0.0), price)
        t.add("unexplained", d.unexplained or None, price)
    return t


def _total(parts: list[dict[str, float | None]]) -> dict[str, float | None]:
    """The sum of rounded parts, so that what is shown adds up. None if any part is."""
    out = {}
    for key in ("litres", "cost"):
        values = [p[key] for p in parts]
        out[key] = None if None in values else round(sum(values), 2)
    return out


def _first_of_month(label: int) -> int:
    return date.fromordinal(max(1, label)).replace(day=1).toordinal()


def _same_month(a: int, b: int) -> bool:
    return _first_of_month(a) == _first_of_month(b)


def _month(days: list[OilDay]) -> list[OilDay]:
    """The days in the same month as the newest."""
    return [d for d in days if _same_month(d.day, days[-1].day)][-MONTH_DAYS:]


def _n(v: Any, most: float | None = None) -> float | None:
    """A saved number, brought to between 0 and `most` when that is given."""
    if v is None:
        return None
    v = float(v)
    if not math.isfinite(v):
        raise ValueError("not a number")
    return v if most is None else min(max(v, 0.0), most)


def _r(v: float | None) -> float | None:
    return None if v is None else round(v, 2)
