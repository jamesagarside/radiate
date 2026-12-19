"""Failure detectors (spec 7). Pure: the caller passes monotonic `now` and readings.

- No heat: the heating relay has been on (outside store recovery) with at least one
  radiator valve open for 30 min, and nothing shows heat arriving: no TRV warming,
  no ordinary calling room warming and no rise on a passive (bypass) radiator's room.
  Out of oil or burner lockout. Time with every valve shut does not count: then the
  radiators cannot show heat whatever the boiler does.
- Short-cycling (spec 5.6): more than 4 relay starts in an hour, or burns cut short
  of the minimum by something other than Radiate, still happening an hour after the
  first one (cut burns at least an hour apart within the last two hours).
  Radiate's own guard allows at most `max_starts_per_hour`, so this catches another
  controller, a manual switch or a relay dropping out. Minimum off is raised by
  5 min (to at most 30 min) for 24 h, at most once an hour.
- Stuck valve: a room called for heat with its valve open and the TRV heating for
  40 min of flow, other radiators warmed, but its own TRV did not, in 3 burns in a
  row. The room is flagged untrusted (learning paused) until its radiator warms.
  A TRV on the room sensor (`temperature_sensor_select: remote_temperature`) reports
  the room's temperature as its own, so it never shows its radiator warming. There the
  room itself is judged, for each 90 min of heat in a burn (the first one also if the
  burn ends after at least 40 min): under 0.2 K of rise is a miss, if at least half of the
  other rooms calling warmed and the room has not warmed earlier in the burn (0.6 K
  within an hour, or in one of those 90 min). A burn can
  last most of a day in cold weather, so one can hold all 3 misses. The flag clears when
  the room rises 0.6 K within an hour. A room with a heat source of its own, or one
  warming by more than its model explains, can do that without its radiator, so there it
  takes 3 warm burns with no miss between to clear the flag or forget a miss. A burn that
  shows neither leaves the count alone: resetting it would keep a repaired kitchen flagged.
  Time with a fire, an open window or a shower is left out.
- Leaking valve ("rise with valve closed"): while the boiler sends flow, the room is
  not calling, its TRV reports it is not heating and its radiator has been off for
  20 min, the TRV's reading rises at least 1 K relative to the room sensor, in 2 of
  the last 5 judged burns. Water is getting past a valve that should be shut: lost
  calibration or a worn seat. Relative to the room, so sun or guests warming the room
  do not count. The flag clears after 5 judged burns in a row that stayed cool
  (under 0.5 K over at least 30 min of such flow).
"""

from __future__ import annotations

from dataclasses import dataclass, field

NO_HEAT_AFTER_S = 30 * 60
# Rise of the TRV's internal reading above the room temperature (or of the reading
# itself without a room sensor) that means its radiator is warming. Relative to the
# room, so a radiator slowly warming in a cooling room still counts.
TRV_RISE_K = 0.6
PASSIVE_RISE_K = 0.3  # room rise on the always-open bypass radiator
ROOM_RISE_KPH = 0.3  # a calling room warming at least this fast is getting heat
MAX_TICK_S = 300.0  # longer gaps (restart, stalled loop) are not counted
NO_HEAT_MESSAGE = "No heat: check oil and boiler lockout"

SHORT_CYCLE_STARTS = 4  # more than this many relay starts in an hour
SHORT_CYCLE_STEP_S = 5 * 60
SHORT_CYCLE_MIN_OFF_CAP_S = 30 * 60
SHORT_CYCLE_HOLD_S = 24 * 3600
HOUR = 3600.0

STUCK_AFTER_S = 40 * 60  # flow with the valve open and calling, per burn
STUCK_BURNS = 3
# A TRV on the room sensor: the room's rise while it calls, in place of the TRV's. Chosen
# on 2,900 simulated room burns at -3 to 8 °C (docs/simulation.md): a seized room without a
# heat source rises at most 0.3 K in any hour and 0.1 K in its first 90 min; a slow healthy
# bedroom often shows nothing for 40 min on a cold morning.
ROOM_WARMED_K = 0.6
ROOM_WARMED_WITHIN_S = 3600.0
ROOM_COLD_K = 0.2
ROOM_JUDGE_S = 90 * 60
ROOM_CLEAR_BURNS = 3  # warm burns, no miss between, that clear a room with its own heat source

# Leaking valve. In simulation a healthy shut valve's TRV rises at most 0.3 K against
# the room in a burn; a valve passing a tenth of its flow rises 1.1 to 1.2 K.
LEAK_SETTLE_S = 20 * 60  # radiator off at least this long before watching it
LEAK_RISE_K = 1.0
LEAK_WINDOW = 5  # judged burns kept
LEAK_BURNS = 2  # burns that warmed, within the window, to raise the flag
LEAK_CLEAR_S = 30 * 60  # shut flow a burn needs to count as clearly cool


def _rise(points: list[tuple[float, float]]) -> float:
    """Latest reading minus the lowest one in the window."""
    if not points:
        return 0.0
    return points[-1][1] - min(v for _, v in points)


@dataclass(slots=True)
class NoHeat:
    open_flow_s: float = 0.0  # flowing with a valve open, since heat was last seen
    last_t: float | None = None
    active: bool = False
    trv: dict[str, list[tuple[float, float]]] = field(default_factory=dict)
    passive: dict[str, list[tuple[float, float]]] = field(default_factory=dict)

    def update(
        self,
        now: float,
        *,
        relay_on: bool,
        flowing: bool,
        any_open: bool,
        trv_readings: dict[str, float],
        passive_readings: dict[str, float],
        rooms_warming: bool,
    ) -> bool:
        """Advance one tick. Returns True when the no-heat condition is newly raised."""
        dt = 0.0 if self.last_t is None else min(MAX_TICK_S, max(0.0, now - self.last_t))
        self.last_t = now
        if not relay_on:
            # Boiler not asked for heat: nothing to judge. Clear any alert.
            self._reset()
            self.active = False
            return False
        if not flowing:
            # Store recovery: the radiators get no flow by design. Pause.
            self._reset()
            return False
        window = NO_HEAT_AFTER_S + 10 * 60
        for store, readings in ((self.trv, trv_readings), (self.passive, passive_readings)):
            for key, value in readings.items():
                pts = store.setdefault(key, [])
                pts.append((now, value))
                store[key] = [p for p in pts if now - p[0] <= window]
        heat = (
            rooms_warming
            or any(_rise(p) >= TRV_RISE_K for p in self.trv.values())
            or any(_rise(p) >= PASSIVE_RISE_K for p in self.passive.values())
        )
        if heat:
            self.open_flow_s = 0.0
            self.active = False
            return False
        if any_open:
            self.open_flow_s += dt
        if not self.active and self.open_flow_s >= NO_HEAT_AFTER_S:
            self.active = True
            return True
        return False

    def _reset(self) -> None:
        self.open_flow_s = 0.0
        self.trv.clear()
        self.passive.clear()


@dataclass(slots=True)
class ShortCycle:
    starts: list[float] = field(default_factory=list)  # observed relay starts
    cut_burns: list[float] = field(default_factory=list)  # ends of burns cut short
    relay: bool | None = None  # observed relay last tick
    burn_start: float | None = None
    commanded: bool = False  # what Radiate asked for last tick
    extra_off_s: float = 0.0
    until: float | None = None  # when the raised minimum off ends
    raised_at: float | None = None

    def min_off_s(self, base_s: float) -> float:
        if self.extra_off_s <= 0:
            return base_s
        return min(max(base_s, SHORT_CYCLE_MIN_OFF_CAP_S), base_s + self.extra_off_s)

    def update(self, now: float, *, relay_on: bool, min_burn_s: float, base_off_s: float) -> bool:
        """Advance one tick with the observed relay. Returns True when minimum off is raised."""
        if self.until is not None and now >= self.until:
            self.extra_off_s, self.until = 0.0, None
        if self.relay is not None and relay_on != self.relay:
            if relay_on:
                self.starts.append(now)
                self.burn_start = now
            else:
                cut = self.burn_start is not None and now - self.burn_start < min_burn_s
                if cut and self.commanded:
                    self.cut_burns.append(now)  # Radiate still wanted heat
                self.burn_start = None
        self.relay = relay_on
        self.starts = [t for t in self.starts if now - t < HOUR]
        self.cut_burns = [t for t in self.cut_burns if now - t < 2 * HOUR]

        too_many = len(self.starts) > SHORT_CYCLE_STARTS
        # Still happening after an hour: cut burns at least an hour apart in the last two.
        cut_for_two_hours = bool(self.cut_burns) and (
            self.cut_burns[-1] - self.cut_burns[0] >= HOUR
        )
        if not (too_many or cut_for_two_hours):
            return False
        if self.raised_at is not None and now - self.raised_at < HOUR:
            return False
        room = max(0.0, SHORT_CYCLE_MIN_OFF_CAP_S - base_off_s)
        self.extra_off_s = min(room, self.extra_off_s + SHORT_CYCLE_STEP_S)
        self.until = now + SHORT_CYCLE_HOLD_S
        self.raised_at = now
        # Judge the next hour on fresh evidence.
        self.starts.clear()
        self.cut_burns.clear()
        return True

    def message(self, base_off_s: float) -> str:
        minutes = round(self.min_off_s(base_off_s) / 60)
        return f"Boiler short-cycling: minimum off raised to {minutes} min"


@dataclass(slots=True)
class ValveCheck:
    """Per room: does its radiator warm when its valve should be open, and stay cool
    when it should be shut? One verdict of each a burn, or more from `judge_room`."""

    misses: int = 0  # burns (or 90 min stretches, `judge_room`) with no warming between
    untrusted: bool = False  # stuck: not warming when open
    eligible_s: float = 0.0  # this burn: flowing, calling, valve open, TRV heating
    low: float | None = None  # this burn: lowest TRV reading relative to the room
    rose: bool = False  # this burn: the radiator warmed
    judged: bool = False  # this burn's verdict is in
    # A TRV on the room sensor (`observe_room`): the room's readings over the last hour,
    # as (eligible seconds, °C), and the stretch of up to ROOM_JUDGE_S being judged.
    recent: list[tuple[float, float]] = field(default_factory=list)
    stretch_s: float = 0.0
    stretch_low: float | None = None
    stretch_rise: float = 0.0
    warmed: bool = False  # this burn: a stretch warmed the room, if slower than `rose` asks
    others_warmed: bool = False  # this burn: half of the other calling rooms warmed
    over: bool = False  # the burn has ended; its figures stay until the next one starts
    other_heat: bool = False  # this burn: something besides the radiator may warm the room
    # Burns that warmed the room from their start, with no miss between. Not saved across
    # a restart, which can only delay a clear.
    warm_burns: int = 0
    # Leak verdicts of the last judged burns, oldest first: True warmed, False stayed cool.
    leak_history: list[bool] = field(default_factory=list)
    leaking: bool = False
    shut_s: float = 0.0  # this burn: flow while the valve is shut and watched
    shut_low: float | None = None  # this burn: lowest offset while shut
    shut_rise: float = 0.0  # this burn: largest rise from that low

    @property
    def leak_burns(self) -> int:
        return sum(self.leak_history)

    def observe_shut(self, dt: float, *, flowing: bool, shut: bool, offset: float | None) -> bool:
        """Watch a valve that should be shut. True when it is newly flagged as leaking.

        `shut`: the valve has been shut since before this flow started, long enough for
        the radiator to cool, so any warming is water getting past it.
        `offset`: the TRV's reading minus the room sensor's.
        """
        if flowing:
            if shut and offset is not None:
                self.shut_s += dt
                low = offset if self.shut_low is None else min(self.shut_low, offset)
                self.shut_low = low
                self.shut_rise = max(self.shut_rise, offset - low)
            return False
        # The burn is over: judge it. A leak shows in some burns and not others (it
        # depends on how many other valves share the flow), hence a window of verdicts.
        verdict: bool | None = None
        if self.shut_s > 0 and self.shut_rise >= LEAK_RISE_K:
            verdict = True
        elif self.shut_s >= LEAK_CLEAR_S and self.shut_rise < LEAK_RISE_K / 2:
            verdict = False  # clearly cool; in between says nothing either way
        self.shut_s, self.shut_low, self.shut_rise = 0.0, None, 0.0
        if verdict is None:
            return False
        self.leak_history = [*self.leak_history, verdict][-LEAK_WINDOW:]
        if not self.leaking and self.leak_burns >= LEAK_BURNS:
            self.leaking = True
            return True
        if self.leaking and len(self.leak_history) == LEAK_WINDOW and not self.leak_burns:
            self.leaking = False
        return False

    def observe(
        self,
        dt: float,
        *,
        flowing: bool,
        eligible: bool,
        offset: float | None,
    ) -> None:
        """Watch a radiator that should be warming. `offset`: the TRV's reading minus
        the room sensor's."""
        if not flowing:
            self._new_burn()
            return
        if offset is not None:
            self.low = offset if self.low is None else min(self.low, offset)
            if not self.rose and offset - self.low >= TRV_RISE_K:
                self.rose = self.judged = True
                self.misses, self.untrusted = 0, False
        if eligible:
            self.eligible_s += dt

    def _new_burn(self) -> None:
        self.eligible_s, self.low, self.rose, self.judged = 0.0, None, False, False
        self.recent = []
        self._new_stretch()
        self.warmed = self.others_warmed = self.over = self.other_heat = False

    def _new_stretch(self) -> None:
        self.stretch_s, self.stretch_low, self.stretch_rise = 0.0, None, 0.0

    def observe_room(
        self, dt: float, *, flowing: bool, eligible: bool, room: float | None, other_heat: bool
    ) -> None:
        """`observe` for a TRV on the room sensor. `room`: the room sensor's reading, or
        None while it is stale or a fire, window or shower is disturbing it.
        `other_heat`: the room has a heat source besides its radiator, or warms by more
        than its model explains. That can be the sun, or a freed valve in a room whose
        model has learned that its radiator does nothing, so it counts but not at once."""
        if not flowing:
            self.over = self.eligible_s > 0
            return
        if self.over:
            self._new_burn()
        if not eligible or room is None:
            self.recent, self.stretch_low = [], None  # no rise across the gap
            return
        self.eligible_s += dt
        self.other_heat = self.other_heat or other_heat
        at = self.eligible_s
        self.recent = [p for p in self.recent if at - p[0] <= ROOM_WARMED_WITHIN_S]
        self.recent.append((at, room))
        if _rise(self.recent) >= ROOM_WARMED_K - 1e-6:
            self.rose = True
            if not self.other_heat:
                self.misses, self.untrusted = 0, False
        self.stretch_s += dt
        self.stretch_low = room if self.stretch_low is None else min(self.stretch_low, room)
        self.stretch_rise = max(self.stretch_rise, room - self.stretch_low)

    def judge_room(self, others_warmed: bool) -> bool:
        """`judge` for a TRV on the room sensor. True when newly untrusted.

        `others_warmed`: at least half of the other rooms calling in this burn warmed, so
        heat was there to be had.
        """
        if not self.over:
            self.others_warmed = others_warmed
        # The first stretch may end with the burn; the later ones count only in full.
        first = not self.judged
        if not (self.stretch_s >= ROOM_JUDGE_S or (self.over and first)):
            return False
        self.judged = True
        long_enough, rise = self.stretch_s >= STUCK_AFTER_S, self.stretch_rise
        self._new_stretch()
        if rise >= ROOM_WARMED_K - 1e-6:
            self.warmed = True  # the radiator works: no miss for the rest of this burn
            if not first:
                return False  # at most one warm verdict a burn: a fire can last for hours
            self.warm_burns += 1
            if self.warm_burns >= ROOM_CLEAR_BURNS or not (self.other_heat or self.untrusted):
                self.misses, self.untrusted = 0, False
        elif (
            long_enough
            and rise < ROOM_COLD_K - 1e-6
            and not (self.rose or self.warmed)
            and self.others_warmed
        ):
            self.warm_burns = 0
            return self._miss()
        return False

    def judge(self, house_heat: bool) -> bool:
        """Count a miss once this burn has been long enough. True when newly untrusted.

        Only when another radiator warmed this burn: otherwise no heat is arriving at
        all, which is the no-heat check's job.
        """
        if self.judged or self.rose or self.eligible_s < STUCK_AFTER_S or not house_heat:
            return False
        self.judged = True
        return self._miss()

    def _miss(self) -> bool:
        self.misses += 1
        if self.misses >= STUCK_BURNS and not self.untrusted:
            self.untrusted = True
            return True
        return False
