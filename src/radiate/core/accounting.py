"""Oil and runtime accounting per day, and the daily balance score (spec 5.6, 9).

Pure: the caller passes monotonic `now`, a local day label and what happened this
tick. Burner time is the burner's firing time when the relay's power metering shows
it (basis `firing`). Without metering it falls back to relay time (basis `relay`),
which includes the boiler's own thermostat cycling inside a call, so litres and kWh
are an upper bound; a day with both is `mixed`. Relay time and relay-basis litres are
always reported too.

`burner_hours`, `litres` and `kwh` are heating only: the savings fit compares them with
the weather, which hot water doesn't follow. The `_total` figures add the hot-water
store's metered firing, for anything that says how much oil the boiler used. Without
metering the store can't be counted, and they equal the heating figures.

Only what was seen counts. A relay the driver could not read counts nothing, and in a
dry run, where Radiate does not run the boiler, relay time is not burner time and
burns get no arrival spread: only a metered burner counts.

A day is partial when Radiate did not see all of it: it started after midnight
(a first install, or a restart without saved state), there was a long gap between
ticks, Radiate was down, or the relay or its power could not be read. So is a day with a
lockout that metering did not show. Its totals cover what was seen, and it gets no
balance score: a first day starts with untrained models, so its arrival spread says
little about the house.
"""

from __future__ import annotations

import statistics
from dataclasses import dataclass, field

KWH_PER_LITRE = 10.35  # kerosene
EFFICIENCY = 0.85  # assumed, spec 5.6
MAX_TICK_S = 300.0  # longer gaps (restart, stalled loop) are not counted
PARTIAL_AFTER_S = 30 * 60  # time missed (unseen or unread) in a day that is still whole
# Unmetered relay time a metered day may have and still count as metered (`firing`).
FALLBACK_OK_S = 10 * 60
UNREAD_ALERT_S = 10 * 60  # relay unread for longer than this in a day raises an alert
UNREAD_MESSAGE = (
    "The boiler relay or its power couldn't be read for more than 10 minutes today. "
    "Any burner time in those minutes isn't counted"
)
MIN_RATE_RELAY_S = 30 * 60  # relay time before relights per relay hour mean much
HISTORY_DAYS = 7
BALANCE_FULL_SPREAD_MIN = 120.0
# Burn-length histogram, minutes: under 10, 10 to 20, ..., 120 and over.
BURN_EDGES_MIN = (10, 20, 30, 60, 120)
BURN_BUCKETS = ("under_10", "10_to_20", "20_to_30", "30_to_60", "60_to_120", "over_120")


def most_in_an_hour(times: list[float]) -> int:
    """The most of these times (seconds) in any 60 minutes."""
    return max((sum(1 for t in times if a <= t < a + 3600) for a in times), default=0)


def balance_score(spreads_min: list[float]) -> float | None:
    """100 x (1 - median spread / 120 min), clamped 0 to 100 (spec 9)."""
    if not spreads_min:
        return None
    med = statistics.median(spreads_min)
    return round(max(0.0, min(100.0, 100.0 * (1.0 - med / BALANCE_FULL_SPREAD_MIN))), 1)


def _any(heating: bool | None, store: bool | None) -> bool | None:
    """Whether the burner fires for either circuit, or None when neither is metered."""
    if heating is None and store is None:
        return None
    return bool(heating or store)


@dataclass(slots=True)
class DayTotals:
    day: int
    burner_s: float = 0.0  # heating burner time on the day's basis: firing_s + fallback_s
    relay_s: float = 0.0  # heating relay on, as read
    firing_s: float = 0.0  # heating burner firing, metered
    fallback_s: float = 0.0  # heating relay on, unmetered, while Radiate ran the boiler
    metered_s: float = 0.0  # time with heating burner metering
    store_firing_s: float = 0.0  # store burner firing, metered
    both_s: float = 0.0  # in burner_s and store_firing_s at once
    burner_starts: int = 0  # heating burner lighting, metered
    # Heating burner starts after the first in a call. Not saved: see `Ledger.update`.
    relights: int = 0
    store_starts: int = 0
    # Times the burner lit (monotonic) for either circuit; one that serves both counts once.
    lit: list[float] = field(default_factory=list)
    starts: list[float] = field(default_factory=list)  # relay start times (monotonic)
    burns_min: list[float] = field(default_factory=list)  # completed burns, minutes
    spreads_min: list[float] = field(default_factory=list)  # arrival spread per burn
    below_min: dict[str, float] = field(default_factory=dict)  # comfort minutes below
    unseen_s: float = 0.0  # time in this day that Radiate did not see
    # Time Radiate ran but could not read the relay or its power, and counted no burner
    # time for (a lost power reading with the heating relay on is `fallback_s` instead).
    relay_unread_s: float = 0.0
    # Unmetered relay time went uncounted because the no-heat alert was up. The half hour
    # or more before the alert was counted, so the day's oil is uncertain. Not saved.
    no_heat: bool = False

    @property
    def partial(self) -> bool:
        return self.no_heat or self.unseen_s + self.relay_unread_s > PARTIAL_AFTER_S

    @property
    def unread_alert(self) -> bool:
        """The relay went unread for long enough today that the day's totals are low."""
        return self.relay_unread_s > UNREAD_ALERT_S

    @property
    def total_s(self) -> float:
        """Burner time for heating and the store. There is one burner, whoever calls."""
        return self.burner_s + self.store_firing_s - self.both_s


@dataclass(slots=True)
class Arrival:
    """Rooms calling when a burn started, and when each stopped calling."""

    rooms: set[str]
    arrived: dict[str, float] = field(default_factory=dict)


@dataclass(slots=True)
class Ledger:
    today: DayTotals = field(default_factory=lambda: DayTotals(day=0))
    history: list[dict] = field(default_factory=list)  # closed day summaries, oldest first
    relay: bool | None = None  # observed relay last tick (None: not read)
    burner: bool | None = None  # heating burner firing last tick (None: not metered)
    store_burner: bool | None = None
    unread: bool = False  # last tick, there was a relay but it or its power was not read
    no_heat: bool = False  # last tick, the no-heat alert was up
    live: bool = True  # last tick, Radiate ran the boiler (not a dry run)
    burn_start: float | None = None
    firing: bool = False  # guard FIRING last tick
    arrival: Arrival | None = None
    last_t: float | None = None
    minute: int | None = None
    started: bool = False  # `today.day` has been set from a real label
    resumed: bool = False  # restored from a save: the gap to the next tick was all unseen
    lit_recent: list[float] = field(default_factory=list)  # burner lit, the last hour
    # The heating burner has lit in this relay call. A call whose start was not seen (one
    # under way when Radiate started) is taken to have lit already.
    call_lit: bool = True

    def update(
        self,
        now: float,
        day: int | None,
        *,
        relay_on: bool,
        firing: bool,
        calling: set[str],
        below: dict[str, bool],
        minute: int | None = None,
        nozzle_lph: float | None = None,
        relay_observed: bool = True,
        live: bool = True,
        heating_burner: bool | None = None,
        store_burner: bool | None = None,
        relay_unread: bool = False,
        no_heat: bool = False,
    ) -> dict | None:
        """Advance one tick. Returns the summary of a day that just closed, if any.

        `relay_observed`: `relay_on` was read from the relay. `relay_unread`: there is a
        relay, but it or a power reading it has given before could not be read. `live`:
        Radiate runs the boiler (False in a dry run). `heating_burner`, `store_burner`:
        the burner firing on each channel, from power metering, or None. `no_heat`: the
        no-heat alert is up, so unmetered relay time is not taken for burner time.
        """
        gap = 0.0 if self.last_t is None else max(0.0, now - self.last_t)
        # After a restore nothing is known of the time since the saved tick.
        dt = 0.0 if self.resumed else min(MAX_TICK_S, gap)
        if self.resumed:
            # The save has no count of relights. Burner starts less relay starts stands in: a
            # call the burner never lit in takes one away, so it tends to be too few.
            t = self.today
            t.relights = max(0, t.burner_starts - len(t.starts))
        self.resumed = False
        missed = gap - dt  # not counted: Radiate was not running, or the loop stalled
        self.last_t = now
        # The interval since the last tick belongs to the day it started in, and is
        # counted by what was seen at its start.
        d = self.today
        burned = d.burner_s
        if self.relay:
            d.relay_s += dt
        if self.burner is not None:
            d.metered_s += dt
            if self.burner:
                d.firing_s += dt
                d.burner_s += dt
        elif self.relay and self.live:
            if self.no_heat:
                d.no_heat = True
            else:
                d.fallback_s += dt
                d.burner_s += dt
        if self.store_burner:
            d.store_firing_s += dt
            if d.burner_s > burned:
                d.both_s += dt
        if self.unread and d.burner_s == burned:
            d.relay_unread_s += dt
        # Time since local midnight, when known, for the part of a gap in a new day.
        since_midnight = minute * 60.0 if minute is not None else 0.0

        closed = None
        label = self._label(day, minute)
        if not self.started:
            self.today.day, self.started = label, True
            self.today.unseen_s = since_midnight
        elif label != self.today.day:
            self.today.unseen_s += max(0.0, missed - since_midnight)
            closed = self.summary(nozzle_lph)
            self.history = [*self.history, closed][-HISTORY_DAYS:]
            self.today = DayTotals(day=label, unseen_s=min(missed, since_midnight))
        else:
            self.today.unseen_s += missed

        t = self.today
        for rid, is_below in below.items():
            if is_below:
                t.below_min[rid] = t.below_min.get(rid, 0.0) + dt / 60
        relay = relay_on if relay_observed else None
        if self.relay is not None and relay is not None and relay != self.relay:
            if relay:
                t.starts.append(now)
                self.call_lit = False
                self.burn_start = now
            else:
                if self.burn_start is not None:
                    t.burns_min.append((now - self.burn_start) / 60)
                self.burn_start = None
        if self.burner is False and heating_burner:
            t.burner_starts += 1
            # A call's first lighting is Radiate's, any more are the boiler's own thermostat.
            t.relights += self.call_lit
        self.call_lit = self.call_lit or bool(heating_burner)
        if self.store_burner is False and store_burner:
            t.store_starts += 1
        if _any(self.burner, self.store_burner) is False and (heating_burner or store_burner):
            t.lit.append(now)
            self.lit_recent.append(now)
        self.lit_recent = [x for x in self.lit_recent if now - x < 3600]
        self.relay, self.unread, self.no_heat = relay, relay_unread, no_heat
        self.burner, self.store_burner, self.live = heating_burner, store_burner, live
        # A dry run's burns are Radiate's intentions, not the boiler's: no spread.
        self._track_arrival(now, firing and live, calling)
        return closed

    def _label(self, day: int | None, minute: int | None) -> int:
        if day is not None:
            self.minute = minute
            return day
        label = self.today.day
        if minute is not None and self.minute is not None and minute < self.minute - 720:
            label += 1  # local midnight passed
        if minute is not None:
            self.minute = minute
        return label

    def _track_arrival(self, now: float, firing: bool, calling: set[str]) -> None:
        if firing and not self.firing:
            self.arrival = Arrival(rooms=set(calling)) if len(calling) >= 2 else None
        a = self.arrival
        if a is not None:
            for rid in a.rooms - calling - a.arrived.keys():
                a.arrived[rid] = now
            if not firing or len(a.arrived) == len(a.rooms):
                # Rooms still calling when the burn ends count as arriving then. With
                # no room arriving at all there is no spread to measure.
                if a.arrived:
                    times = [a.arrived.get(rid, now) for rid in a.rooms]
                    self.today.spreads_min.append((max(times) - min(times)) / 60)
                self.arrival = None
        self.firing = firing

    def burner_starts_last_hour(self, now: float) -> int | None:
        """Times the burner lit in the last hour, or None while it is not metered."""
        if self.burner is None and self.store_burner is None:
            return None
        return sum(1 for x in self.lit_recent if now - x < 3600)

    def summary(self, nozzle_lph: float | None) -> dict:
        t = self.today
        hours = t.burner_s / 3600
        burns = t.burns_min
        histogram = dict.fromkeys(BURN_BUCKETS, 0)
        for b in burns:
            idx = sum(1 for edge in BURN_EDGES_MIN if b >= edge)
            histogram[BURN_BUCKETS[idx]] += 1
        litres = hours * nozzle_lph if nozzle_lph else None
        metered = t.metered_s > 0
        total_l = t.total_s / 3600 * nozzle_lph if nozzle_lph else None

        def h(s: float) -> float:
            return round(s / 3600, 2)

        def kwh(v: float | None) -> float | None:
            return round(v * KWH_PER_LITRE * EFFICIENCY, 1) if v is not None else None

        def litres_for(s: float) -> float | None:
            return round(s / 3600 * nozzle_lph, 2) if nozzle_lph else None

        # A few unmetered minutes (a restart, a missing power reading) leave the day metered.
        mixed = t.fallback_s >= FALLBACK_OK_S
        spreads = t.spreads_min
        return {
            "day": t.day,
            # Radiate missed part of the day: totals cover what it saw, no balance score.
            "partial": t.partial,
            # Seconds missed: the relay could not be read, and Radiate was not running.
            "relay_unread_s": round(t.relay_unread_s),
            "unseen_s": round(t.unseen_s),
            # What heating `burner_hours`, `litres` and `kwh` are counted from, and the seconds of
            # unmetered relay time in them (under 10 minutes a day still reads `firing`).
            "basis": ("mixed" if mixed else "firing") if metered else "relay",
            "fallback_s": round(t.fallback_s),
            "burner_hours": round(hours, 2),
            "relay_hours": h(t.relay_s),
            # Relay time: an upper bound, as the boiler's own thermostat cycles inside.
            "litres_relay": litres_for(t.relay_s),
            # The burner as the relay's power metering shows it (None: not metered).
            "burner": {
                "metered": metered,
                "heating_hours": h(t.firing_s) if metered else None,
                "heating_starts": t.burner_starts if metered else None,
                "store_hours": h(t.store_firing_s) if metered else None,
                "store_starts": t.store_starts if metered else None,
                "store_litres": litres_for(t.store_firing_s) if metered else None,
                # The burner lighting for either circuit, and the most in any hour. Then
                # the heating's relights inside calls, and how many per hour of relay time.
                "starts": len(t.lit) if metered else None,
                "max_starts_in_hour": most_in_an_hour(t.lit) if metered else None,
                "relights": t.relights if metered else None,
                "relights_per_relay_hour": round(t.relights / (t.relay_s / 3600), 1)
                if metered and t.relay_s >= MIN_RATE_RELAY_S
                else None,
            },
            "starts": len(t.starts),
            "max_starts_in_hour": most_in_an_hour(t.starts),
            "burns": {
                "count": len(burns),
                "mean_min": round(sum(burns) / len(burns), 1) if burns else None,
                "min_min": round(min(burns), 1) if burns else None,
                "max_min": round(max(burns), 1) if burns else None,
                "histogram": histogram,
            },
            "litres": round(litres, 2) if litres is not None else None,
            "kwh": kwh(litres),
            # Heating plus the hot-water store, where it is metered.
            "burner_hours_total": h(t.total_s),
            "litres_total": litres_for(t.total_s),
            "kwh_total": kwh(total_l),
            "balance": {
                "starts_measured": len(spreads),
                "arrival_spread_min": round(statistics.median(spreads), 1) if spreads else None,
                "score": None if t.partial else balance_score(spreads),
            },
            "comfort_minutes_below": {rid: round(v, 1) for rid, v in sorted(t.below_min.items())},
        }
