"""The control step: `decide(config, snapshot, state) -> actions` (spec 6).

No I/O, no clock, no randomness: given the same config, state and snapshot sequence it
always produces the same actions, so any day can be replayed from the decision log.
The caller owns `state` and must not share it between houses.
"""

from __future__ import annotations

import dataclasses
import math
from dataclasses import dataclass, field

from . import disturbance, provenance
from .accounting import UNREAD_MESSAGE, Ledger
from .allocator import Allocation, AllocRoom, allocate
from .boiler import HIDDEN_RELAY_S, BoilerGuard
from .disturbance import DisturbanceState
from .estimator import RoomEstimator, local_slope
from .health import (
    LEAK_SETTLE_S,
    MAX_TICK_S,
    NO_HEAT_MESSAGE,
    ROOM_RISE_KPH,
    STUCK_AFTER_S,
    NoHeat,
    ShortCycle,
    ValveCheck,
)
from .outdoor import DEFAULT_OUTDOOR_C
from .provenance import Conditions, Provenance
from .quiet import clock_text
from .savings import MAX_TICK_S as SAVINGS_TICK_S
from .savings import RoomSample, SavingsMeter
from .types import (
    Actions,
    BoilerConfig,
    BoilerState,
    DemandMode,
    HeatSource,
    HouseConfig,
    Mode,
    Reason,
    RoomConfig,
    RoomInput,
    RoomRole,
    RoomUse,
    Snapshot,
    ValveAction,
)
from .valve import flow_fraction, supply_factor

ROOM_SENSOR_STALE_S = 20 * 60
TRV_STALE_S = 30 * 60
SLOPE_WINDOW_S = 15 * 60
RADIATOR_TAU_S = 15 * 60
SETPOINT_SETTLE_S = 15 * 60
DEFAULT_LAG_S = 8 * 60
LAG_RISE_K = 0.6
LAG_TIMEOUT_S = 40 * 60
LAG_SAMPLES = 15  # arrivals kept per room; the arrival lag is their median
CALL_BIAS_K = 0.6  # TRV setpoint lead while Radiate wants a room heated
TRV_MIN_C = 4.0  # TRVZB setpoint range, 0.5 K steps
TRV_MAX_C = 35.0
SINK_LEAD_K = 1.0  # top-up and dump rooms: TRV setpoint at least this above its reading
TOPUP_K = 0.3
DEFAULT_LOCKSHIELD = 60
LOCKSHIELD_MIN_WEIGHT = 30.0  # histogram weight before the lockshield cap is learned
MIN_OPENING_STEP = 3
OPENING_WRITE_INTERVAL_S = 10 * 60
BIG_OPENING_STEP = 15
# Opening hold (spec 4.5): allocation re-solves every tick and steps a warming room down
# as it nears its target, so a valve stepped down every few minutes (100, 66, 45 within
# 34 min), each step big enough to pass the 10 minute rule. A lower opening limit now
# waits this long after the last write while the room keeps wanting heat (or keeps not
# wanting it). Opening further is not held, so heat is never delayed; nor are starting or
# stopping a call, a top-up or a heat sink, and closing to 0. In simulation (seeds 1 to
# 9, 5 days) 40 min cut opening changes by a third with no false re-learning; holding
# rises too cut more but re-learned rooms more often (docs/simulation.md).
OPENING_HOLD_S = 40 * 60
CLOSE_BUMP = 10
PREHEAT_MAX_S = 3 * 3600
# Eco, a room with room use (spec 5.8): it may have waited down at its damp floor, so
# optimum start may look this far ahead. Tuned in the simulator (docs/simulation.md):
# 3 h let rooms in use arrive late, 3.5 h started more burns.
PREHEAT_USE_MAX_S = 3.25 * 3600
PREHEAT_MARGIN = 1.2
# A warm-up its warm period overtook may fire the boiler for this many times the time
# optimum start would allow, at most LATE_MAX_S.
LATE_MARGIN = 2.0
LATE_MAX_S = 3 * 3600
PREHEAT_OPEN_SHARE = 0.8  # share of radiators optimum start assumes open at once
INTERNAL_SENSOR_MAX_CONFIDENCE = 0.5  # spec 4.6: the TRV sits beside the radiator
LOCKSHIELD_DECAY = 0.9995  # per firing sample: half-life of about 23 hours of firing
REJECTED_HOLD_S = 3600.0  # learning stays paused this long after a TRV rejected a setting
POOL_BURNS = 1.5  # demand worth a burn: this many minimum burns (spec 5.3)
ECO_LEAD_HOLD = 0.75  # share of that pooled demand that keeps a valve lead going
SOLO_EXTRA_K = 1.0  # occasional and setback rooms wait this much longer than the eco limit
# Heat sink order by room use (spec 5.8): rooms in use first, setback rooms last resort.
_SINK_RANK = {None: 0, RoomUse.IN_USE: 0, RoomUse.OCCASIONAL: 1, RoomUse.SETBACK: 2}
# Disturbances that can warm a TRV with its valve shut, so the leak check looks away.
# Not `unexplained_heat`: the check compares the TRV with the room, which sun or guests
# warm together, and a strong leak itself raises `unexplained_heat`.
LEAK_BLIND_GATES = frozenset({"fire", "fire_holdoff", "window", "shower", "cooker_spike"})
# Disturbances the room model infers: heat it can't explain. A seized radiator teaches it
# that the radiator does nothing, so these also fire when the valve is freed.
MODEL_GATES = frozenset({"unexplained_heat", "cooker_spike"})
# The TRV disagrees (spec 7, fail warm): a calling room whose TRV stays idle while heat
# flows, usually because the TRV compares with its own sensor beside the radiator. Its
# setpoint steps up within a limit, and an alert says so.
TRV_IDLE_GRACE_S = 20 * 60
TRV_NUDGE_STEP_K = 0.5
TRV_NUDGE_EVERY_S = 10 * 60
TRV_NUDGE_MAX_K = 3.0  # the TRV setpoint stays at or below target + this
# An offline TRV with a fresh room sensor still counts for demand (spec 7). If its room
# does not warm by this much over this much heat, its valve is likely shut: it stops
# counting until the TRV is back.
OFFLINE_FLOW_S = 60 * 60
OFFLINE_RISE_K = 0.3
# Room sensor plausibility (spec 7, fail warm): a reading outside this range indoors, or
# one that has not changed for this long while the room's own TRV reading moved by
# SENSOR_FROZEN_TRV_K (its radiator heated) and other rooms' sensors changed, is treated
# as missing. Below frost, a stuck reading is caught sooner. A room that is simply
# steady, such as one at its equilibrium with a seized valve, is not: its TRV is steady.
SENSOR_MIN_C = 0.0
SENSOR_MAX_C = 40.0
SENSOR_FROZEN_S = 12 * 3600
SENSOR_FROZEN_COLD_S = 2 * 3600
SENSOR_FROZEN_TRV_K = 2.0
# Hard frost from a room sensor needs a second source: its TRV this close (it sits by
# the radiator, so reads warmer), or another room below the frost threshold.
HARD_FROST_TRV_K = 2.0
# The gate that relies on the model's own residual in an ordinary room. A sample it holds
# back still feeds change detection, so a model that is wrong cannot lock itself (spec
# 4.3). Not `cooker_spike`: a range cooker's steady heat is never radiator gain.
WATCHED_GATE = "unexplained_heat"
# Sun-shaped (spec 4.3): in daytime, on a day the outdoor temperature has risen this far
# above its lowest since midnight, held-back heat may be the sun, so it is not watched.
SUN_START_MIN = 8 * 60
SUN_END_MIN = 17 * 60
SUN_OUTDOOR_RISE_K = 1.0
# With burner metering, a call for heat brings heat once the burner has fired in it, or
# within this long before it began (the boiler is still hot) (spec 4.1).
BURNER_HOT_S = 15 * 60


@dataclass(slots=True)
class RoomState:
    est: RoomEstimator
    dist: DisturbanceState = field(default_factory=DisturbanceState)
    readings: list[tuple[float, float]] = field(default_factory=list)
    temperature: float | None = None
    drive: float = 0.0
    calling: bool = False
    topup: bool = False  # temporary target above setpoint (burn extension or heat sink)
    extend: bool = False  # topup that may keep the burner running (burn extension)
    lag_samples: list[float] = field(default_factory=list)
    lag_probe: tuple[float, float] | None = None
    lockshield_hist: list[float] = field(default_factory=lambda: [0.0] * 101)
    # Where the model, lags and lockshield histogram were learned (ADR-0007).
    learned: Provenance = field(default_factory=Provenance)
    last_setpoint: float | None = None
    setpoint_changed_at: float = -1e12
    written: ValveAction | None = None
    opening_written_at: float = -1e12
    wanted_heat: bool = False  # calling or topped up when the opening was last decided
    learning_gate: str | None = "starting"
    topup_base: float | None = None  # temperature when the topup started
    target: float = 18.0  # effective target this tick (schedule, mode, optimum start)
    preheating: bool = False
    # Optimum start had a warm-up due to this setpoint and the room has not reached it.
    # `late`: its warm period has begun, and the room finishes the warm-up (spec 6), until
    # `late_until`. `gave_up`: it ran out of time, so it keeps the burner on only if the
    # ordinary rules would have started a burn, with its gain as it was then (`late_gain`:
    # a burn that gets nowhere lowers the gain, which would count as more demand).
    warm_up_to: float | None = None
    late: bool = False
    late_until: float | None = None
    late_gain: float = 0.0
    gave_up: bool = False
    deadline_s: float | None = None
    closed_since: float | None = None  # radiator receiving no heat since
    slope: float | None = None
    residual: float | None = None
    valve: ValveCheck = field(default_factory=ValveCheck)  # stuck and leaking valve checks
    rejected: tuple[str, ...] = ()  # TRV settings the device did not accept (reconciler)
    rejected_until: float = -1e12  # learning paused until then (spec 4.6 valve trusted)
    # A normal room's own sensor is stale and its temperature comes from the TRV, or
    # did within the slope window: the `sensor_stale` gate holds until then.
    fallback_until: float = -1e12
    # The TRV disagrees: calling, heat flowing, TRV idle since; the setpoint step-up.
    trv_idle_since: float | None = None
    trv_nudge_k: float = 0.0
    trv_nudged_at: float = -1e12
    # Calling with the TRV offline: (temperature at the start, seconds of heat since),
    # and whether the room failed to warm, which leaves it out until the TRV is back.
    offline_call: tuple[float, float] | None = None
    offline_stalled: bool = False
    # Room sensor plausibility: its last value, when it last changed, and the range of
    # the TRV's reading since.
    sensor_last: float | None = None
    sensor_changed_at: float | None = None
    trv_range: tuple[float, float] | None = None
    use: RoomUse | None = None  # this tick's room use, from the snapshot (spec 5.8)
    # Quiet hours hold the room this tick (spec 5.10), and its valve settings are held
    # as written at their start, so the valve does not move until they end.
    quiet: bool = False
    quiet_hold: bool = False
    # Solo latch (spec 5.8): in eco, the room passed its solo threshold while calling, so
    # it may start a burn alone and keep it running; cleared when it stops calling. A
    # room without room use has no latch: this is just "below its threshold now".
    solo: bool = False
    # Where `temperature` came from last tick: "sensor" or "trv". When it changes, the
    # reading window starts again, so the step between sources is not a rise or a drop.
    source: str | None = None

    @property
    def arrival_lag_s(self) -> float:
        if not self.lag_samples:
            return DEFAULT_LAG_S
        s = sorted(self.lag_samples)
        return s[len(s) // 2]

    @property
    def lockshield_learned(self) -> bool:
        """Whether the lockshield cap comes from this room's openings, not the default."""
        return sum(self.lockshield_hist) >= LOCKSHIELD_MIN_WEIGHT

    @property
    def lockshield(self) -> int:
        total = sum(self.lockshield_hist)
        if total < LOCKSHIELD_MIN_WEIGHT:
            return DEFAULT_LOCKSHIELD
        acc = 0.0
        for opening, weight in enumerate(self.lockshield_hist):
            acc += weight
            if acc >= 0.9 * total:
                return opening
        return 100


@dataclass(slots=True)
class EngineState:
    rooms: dict[str, RoomState]
    boiler: BoilerGuard = field(default_factory=BoilerGuard)
    last_now: float | None = None
    flow_since: float | None = None
    store_on_since: float | None = None
    supply: float = 1.0
    allocation: Allocation | None = None
    topup_burn: float | None = None  # burn start time for which top-up was used
    no_heat: NoHeat = field(default_factory=NoHeat)  # out of oil or burner lockout
    short_cycle: ShortCycle = field(default_factory=ShortCycle)
    ledger: Ledger = field(default_factory=Ledger)  # oil, runtime and balance per day
    # Set by a restore after downtime or on a first start: how long the relay went
    # unobserved. Used once, on the next tick, by the boiler guard's hand-back.
    relay_unseen_s: float = 0.0
    pooled_demand_s: float = 0.0  # this tick's pooled demand (spec 5.3)
    # Degree-hours, lift and comfort for the day so far (spec 5.9). Read-only for control.
    savings: SavingsMeter = field(default_factory=SavingsMeter)
    burner_at: float | None = None  # the heating burner was last seen firing (metered)
    relay_on_since: float | None = None  # the heating relay has been on since
    # The lowest outdoor temperature since local midnight, and the minute of day it was
    # last updated (a smaller minute is a new day): for the sun-shaped check.
    outdoor_low_c: float | None = None
    outdoor_minute: int | None = None
    # The Radiate version running, set by the caller: recorded with what is learned.
    code_version: str | None = None

    @classmethod
    def new(cls, cfg: HouseConfig) -> EngineState:
        return cls(
            rooms={r.id: RoomState(est=new_estimator(r, cfg)) for r in cfg.rooms if r.controllable}
        )


def new_estimator(rc: RoomConfig, cfg: HouseConfig) -> RoomEstimator:
    """A room model at its priors, with the room's confidence cap and the house's
    learning memory."""
    return RoomEstimator.new(
        rc.heat_source is HeatSource.CONTINUOUS,
        INTERNAL_SENSOR_MAX_CONFIDENCE if rc.role is RoomRole.INTERNAL_SENSOR_ONLY else 1.0,
        cfg.learning.memory_days,
    )


def reset_learned(
    cfg: HouseConfig, st: EngineState, room_ids: list[str] | None = None
) -> list[str]:
    """Put what each room has learned back to its priors: the room model, the arrival
    lags and the lockshield histogram. For models learned under conditions that did not
    hold, such as a dry run that took heat for granted. Every controllable room when
    `room_ids` is None. Returns the rooms reset; raises KeyError for an unknown room."""
    ids = list(st.rooms) if room_ids is None else list(room_ids)
    for rid in ids:
        if rid not in st.rooms:
            raise KeyError(rid)
    for rid in ids:
        rs = st.rooms[rid]
        rs.est = new_estimator(cfg.room(rid), cfg)
        rs.lag_samples = []
        rs.lag_probe = None
        rs.lockshield_hist = [0.0] * 101
        rs.learned = Provenance()
    return ids


def _source(cfg: RoomConfig, inp: RoomInput) -> str:
    """Where `_effective_temperature` takes the room's temperature from."""
    if cfg.role is RoomRole.INTERNAL_SENSOR_ONLY:
        return "trv"
    if inp.temperature is not None and inp.temperature_age_s <= ROOM_SENSOR_STALE_S:
        return "sensor"
    return "trv"


def _on_trv_fallback(rc: RoomConfig, rs: RoomState) -> bool:
    """A `normal` room whose temperature comes from its TRV this tick: its room sensor
    is stale, implausible or not heard since start (spec 7). Not trusted to call for
    heat above the damp floor."""
    return rc.role is RoomRole.NORMAL and rs.source == "trv" and rs.temperature is not None


def _radiator_warm_k(cfg: RoomConfig, inp: RoomInput) -> float | None:
    """The TRV's reading above the room sensor's, when both are fresh: how warm the
    radiator beside the TRV is. None in an internal-sensor room."""
    if (
        cfg.role is not RoomRole.NORMAL
        or not inp.trv_available
        or inp.temperature is None
        or inp.temperature_age_s > ROOM_SENSOR_STALE_S
        or inp.trv_temperature is None
        or inp.trv_age_s > TRV_STALE_S
    ):
        return None
    return inp.trv_temperature - inp.temperature


def _effective_temperature(cfg: RoomConfig, inp: RoomInput) -> float | None:
    trv_ok = inp.trv_temperature is not None and inp.trv_age_s <= TRV_STALE_S
    if cfg.role is RoomRole.INTERNAL_SENSOR_ONLY:
        return inp.trv_temperature + cfg.trv_bias_k if trv_ok else None
    if inp.temperature is not None and inp.temperature_age_s <= ROOM_SENSOR_STALE_S:
        return inp.temperature
    if _sensor_awaited(inp):
        return None  # no TRV fallback until the sensor is past its stale limit
    return inp.trv_temperature + cfg.trv_bias_k if trv_ok else None


def _sensor_awaited(inp: RoomInput) -> bool:
    """A room sensor not heard since start and not yet past its stale limit (spec 7):
    its first reading is awaited rather than the TRV's, which reads its radiator."""
    return (
        inp.temperature is None
        and inp.sensor_missing_s is not None
        and inp.sensor_missing_s < ROOM_SENSOR_STALE_S
    )


def quiet_until(snap: Snapshot, inp: RoomInput) -> int | None:
    """Quiet hours hold this room (spec 5.10): the minute of day they end, or None
    outside them or with an override. The room's own figure covers the house's."""
    if inp.override:
        return None
    return inp.quiet_until_min if inp.quiet_until_min is not None else snap.quiet_until_min


def _quiet(snap: Snapshot, inp: RoomInput) -> bool:
    return quiet_until(snap, inp) is not None


def _target(cfg: HouseConfig, snap: Snapshot, inp: RoomInput) -> float:
    if snap.mode is Mode.AUTO:
        if _quiet(snap, inp):
            # Held at the damp floor (spec 5.10, decided 2026-11-25), never above the
            # setpoint. Frost protection below it applies as always.
            return min(inp.setpoint, cfg.boiler.damp_floor_c)
        return inp.setpoint
    return cfg.boiler.frost_c


def _hysteresis_k(cfg: HouseConfig, rc: RoomConfig) -> float:
    """How far below target a room falls before it starts calling."""
    if rc.role is RoomRole.INTERNAL_SENSOR_ONLY:
        return cfg.internal_sensor_hysteresis_k
    return cfg.hysteresis_k


def _sun_shaped(st: EngineState, snap: Snapshot) -> bool:
    """Daytime, with the outdoor temperature well above its lowest since midnight: heat
    the model can't explain may be the sun. Tracks that lowest temperature."""
    minute = snap.minute_of_day
    if snap.outdoor is not None:
        new_day = st.outdoor_minute is None or minute < st.outdoor_minute
        if new_day or st.outdoor_low_c is None:
            st.outdoor_low_c = snap.outdoor
        else:
            st.outdoor_low_c = min(st.outdoor_low_c, snap.outdoor)
        st.outdoor_minute = minute
    return (
        SUN_START_MIN <= minute < SUN_END_MIN
        and snap.outdoor is not None
        and st.outdoor_low_c is not None
        and snap.outdoor - st.outdoor_low_c >= SUN_OUTDOOR_RISE_K
    )


def solo_threshold_c(target: float, use: RoomUse | None, bcfg: BoilerConfig) -> float:
    """Eco: below this a calling room starts a burn on its own (spec 5.8).

    No room use: target - eco limit, as before. Otherwise
    max(target - limit, min(target, damp_floor_c + damp_margin_k)), where the limit is
    the eco limit, plus SOLO_EXTRA_K for OCCASIONAL and SETBACK.
    """
    if use is None:
        return target - bcfg.eco_limit_k
    limit = bcfg.eco_limit_k + (0.0 if use is RoomUse.IN_USE else SOLO_EXTRA_K)
    floor = bcfg.damp_floor_c + bcfg.damp_margin_k
    return max(target - limit, min(target, floor))


def decide(cfg: HouseConfig, snap: Snapshot, st: EngineState) -> Actions:
    now = snap.now
    dt = 60.0 if st.last_now is None else max(1.0, now - st.last_now)
    st.last_now = now
    reasons: list[Reason] = []
    alerts: list[Reason] = []
    bcfg = cfg.boiler
    demand_mode = snap.demand_mode or bcfg.demand_mode
    eco = demand_mode is DemandMode.ECO

    # Hot-water store and heat availability at the radiators.
    if snap.store_relay:
        if st.store_on_since is None:
            st.store_on_since = now
    else:
        st.store_on_since = None
    if snap.store_burner is not None:
        # Metered: the store has priority exactly while its burner fires (spec 5.5).
        recovering = cfg.store.priority_over_heating and snap.store_relay and snap.store_burner
    else:
        recovering = (
            cfg.store.priority_over_heating
            and st.store_on_since is not None
            and now - st.store_on_since < cfg.store.recovery_s
        )
    # Metered: the circuit is hot once the burner has fired in this call for heat (or
    # shortly before it, so the boiler is still hot), and stays hot through the boiler
    # thermostat's own off periods until the relay goes off. A call with the burner
    # never firing, such as the boiler's own timer holding it off, brings no heat.
    if snap.heating_burner:
        st.burner_at = now
    if snap.heating_relay:
        if st.relay_on_since is None:
            st.relay_on_since = now
    else:
        st.relay_on_since = None
    hot = snap.heating_burner is None or (
        st.burner_at is not None
        and st.relay_on_since is not None
        and st.burner_at >= st.relay_on_since - BURNER_HOT_S
    )
    relay_flow = snap.heating_relay and not recovering  # the boiler is called for heat
    flowing = relay_flow and hot  # heat availability: the radiators get hot water
    # Does the relay (or the burner) show when the radiators get heat? Not when the
    # relay was not read, and not in a dry run without metering: something else, such
    # as the boiler's own timer, runs the boiler then (spec 4.6 `heat_unknown`).
    heat_known = snap.relay_observed and (
        snap.relay_follows_commands or snap.heating_burner is not None
    )
    # How heat is seen now, for the provenance of what is learned (ADR-0007).
    seen = Conditions(live=snap.relay_follows_commands, metered=snap.heating_burner is not None)
    flow_started = flowing and st.flow_since is None
    if flowing:
        if st.flow_since is None:
            st.flow_since = now
    else:
        st.flow_since = None

    out = snap.outdoor
    if out is None:
        out = DEFAULT_OUTDOOR_C  # conservative default when no outdoor reading
    sunny = _sun_shaped(st, snap)
    any_trv = False
    frost = hard_frost = False
    trv_now: dict[str, float] = {}  # fresh TRV readings, for the no-heat check
    passive_now: dict[str, float] = {}
    rooms_warming = False
    any_open = False  # some TRV is open and asking for heat
    below: dict[str, bool] = {}  # rooms short of their setpoint by the comfort limit

    implausible = _implausible_sensors(cfg, snap, st, alerts)
    frost_rooms: set[str] = set()
    unconfirmed: list[RoomConfig] = []  # hard frost from one sensor, not yet confirmed
    quiet_held: set[str] = set()  # rooms quiet hours keep from heating (spec 5.10)

    # --- 1-4: per-room sensing, disturbances, learning, demand -------------------------
    for rc in cfg.rooms:
        if not rc.controllable:
            # A bypass radiator's room warming shows heat arriving. An unheated room is
            # observed only: something other than the radiators, such as the boiler's
            # own casing, can warm it, so it would hide an out-of-oil fault.
            inp = snap.rooms.get(rc.id)
            if (
                rc.role is RoomRole.PASSIVE
                and inp is not None
                and inp.temperature is not None
                and inp.temperature_age_s <= ROOM_SENSOR_STALE_S
            ):
                passive_now[rc.id] = inp.temperature
            continue
        rs = st.rooms[rc.id]
        rule = provenance.invalid(rs.learned, seen, provenance.RULES)
        if rule is not None:
            # A release declared what this room learned invalid (ADR-0007): only this
            # room's learned parts go back to their priors.
            reset_learned(cfg, st, [rc.id])
            reasons.append(
                Reason(
                    "learning.invalidated",
                    f"{rc.name}: learning reset to priors, as it was {rule.why}",
                    rc.id,
                )
            )
        inp = snap.rooms.get(rc.id, RoomInput())
        if rc.id in implausible:
            # Treated as missing (spec 7): the TRV fallback, no external input.
            inp = dataclasses.replace(inp, temperature=None, sensor_missing_s=None)
        rs.use = inp.use
        any_trv = any_trv or inp.trv_available
        # Valve trusted (spec 4.6): a setting the TRV would not take pauses learning
        # while it lasts and for an hour after.
        rs.rejected = inp.trv_rejected
        if inp.trv_rejected:
            rs.rejected_until = now + REJECTED_HOLD_S
        temp = _effective_temperature(rc, inp)
        rs.temperature = temp
        # A reading remembered across a restart counts for demand, but it is not a step
        # seen in the room: slopes, detectors and learning start from the next report.
        restored = inp.temperature_restored and temp is not None
        if restored:
            rs.readings = []
        source = _source(rc, inp)
        if rs.source is not None and source != rs.source:
            # The TRV fallback reads about 1.5 K off the room sensor: no slope or drop
            # across the switch (a restart, a sensor going quiet or coming back).
            rs.readings = []
            rs.dist.forget_readings()
        rs.source = source
        if (
            rc.role is RoomRole.NORMAL
            and temp is not None
            and (inp.temperature is None or inp.temperature_age_s > ROOM_SENSOR_STALE_S)
        ):
            # TRV fallback: keep the gate shut until the slope window holds room
            # sensor readings only again.
            rs.fallback_until = now + SLOPE_WINDOW_S
        target = _target(cfg, snap, inp)
        # No trusted room reading (spec 7): the TRV beside the radiator stands in, but
        # its reading can sit still for hours (on the reference install it held a room
        # "below target" with its valve open all evening). It may hold the room at the
        # damp floor, never heat it to its setpoint or preheat it, override or not.
        fallback = _on_trv_fallback(rc, rs)
        if fallback:
            target = min(target, bcfg.damp_floor_c)
        if rs.last_setpoint is None or abs(target - rs.last_setpoint) > 0.05:
            rs.gave_up = False  # a room gives up on one setpoint only
        rs.preheating = rs.late = False
        rs.deadline_s = None
        quiet = snap.mode is Mode.AUTO and _quiet(snap, inp)
        rs.quiet = _quiet(snap, inp)  # in any mode: no heat sink, valve held
        if snap.mode is Mode.AUTO and temp is not None and not rs.dist.fire and not fallback:
            due = _preheat_due(cfg, rs, inp, temp, out, eco)
            _track_warm_up(cfg, rc, rs, inp, temp, out, due, now)
            if quiet:
                # Quiet hours (spec 5.10): would this room be heating now without them?
                # Optimum start waits for their end, so it never starts during them.
                gap = inp.setpoint - temp
                if gap > _hysteresis_k(cfg, rc) or (rs.calling and gap > 0) or due:
                    quiet_held.add(rc.id)
            elif due:
                target = inp.next_setpoint
                rs.preheating = True
                rs.deadline_s = inp.next_setpoint_in_s
            else:
                # A setback room takes heat only when the boiler is on (spec 5.8).
                rs.late = rs.warm_up_to is not None and not (eco and inp.use is RoomUse.SETBACK)
        else:
            rs.warm_up_to = rs.late_until = None
        rs.target = target

        if rs.last_setpoint is None or abs(target - rs.last_setpoint) > 0.05:
            rs.setpoint_changed_at = now
            rs.last_setpoint = target

        if temp is not None:
            if not restored:
                rs.readings.append((now, temp))
                rs.readings = [p for p in rs.readings if now - p[0] <= SLOPE_WINDOW_S]
            if temp < bcfg.frost_c:
                frost = True
                frost_rooms.add(rc.id)
            if temp < bcfg.hard_frost_c:
                # A room sensor alone can be stuck low: hard frost (no minimum off) needs
                # its TRV to agree, or another room below frost (checked after the loop).
                trv_low = (
                    inp.trv_temperature is not None
                    and inp.trv_age_s <= TRV_STALE_S
                    and inp.trv_temperature < bcfg.hard_frost_c + HARD_FROST_TRV_K
                )
                if _room_sensor_fresh(rc, inp) and not trv_low:
                    unconfirmed.append(rc)
                else:
                    hard_frost = True
        rs.slope = local_slope(rs.readings) if temp is not None and not restored else None
        if inp.trv_available and inp.trv_temperature is not None and inp.trv_age_s <= TRV_STALE_S:
            # Radiator warmth seen by the TRV: its reading above the room's, if known.
            room_t = inp.temperature if rc.role is RoomRole.NORMAL else None
            fresh = room_t is not None and inp.temperature_age_s <= ROOM_SENSOR_STALE_S
            trv_now[rc.id] = inp.trv_temperature - (room_t if fresh else 0.0)
        if (
            (rs.calling or rs.topup)
            and rc.heat_source is None
            and rs.dist.learning_blocked(now) is None
            and rs.slope is not None
            and rs.slope >= ROOM_RISE_KPH
        ):
            rooms_warming = True

        # Radiator drive: low-pass of supply x flow fraction x availability.
        opening = rs.written.opening if rs.written else (inp.opening_echo or 0)
        heating = inp.trv_heating
        if heating is None:
            heating = temp is not None and temp < target
        avail = flowing and st.flow_since is not None and now - st.flow_since >= rs.arrival_lag_s
        u = flow_fraction(opening) if heating and avail else 0.0
        # "Could this radiator be getting heat?" ignores the learned arrival lag: a
        # radiator can warm the room before Radiate's lag estimate says it should.
        # A valve known to be stuck shut does not count, and nor does a top-up or dump
        # room: it is opened briefly, often at the floor, and may warm too little to
        # show heat even when the boiler is fine.
        if (
            inp.trv_available
            and heating
            and opening > 0
            and not rs.valve.untrusted
            and not (rs.topup and not rs.calling)
        ):
            any_open = True
        if flowing and heating and opening > 0:
            rs.closed_since = None
        elif rs.closed_since is None:
            rs.closed_since = now
        drive_target = st.supply * u
        rs.drive += (drive_target - rs.drive) * (1.0 - math.exp(-dt / RADIATOR_TAU_S))
        # Stuck valve (spec 7): calling, valve open, TRV heating, flow, but no warming.
        called = (
            rs.calling
            and inp.trv_available
            and inp.trv_heating is True
            and opening >= cfg.opening_floor
            and not rs.dist.fire
        )
        if inp.trv_on_room_sensor and rc.role is RoomRole.NORMAL:
            # The TRV repeats the room sensor: judge the room's own rise.
            disturbed = rs.dist.learning_blocked(now)
            steady = _room_sensor_fresh(rc, inp) and disturbed in (None, *MODEL_GATES)
            rs.valve.observe_room(
                min(dt, MAX_TICK_S),
                flowing=relay_flow,
                eligible=called,
                room=inp.temperature if steady else None,
                other_heat=rc.heat_source is not None or disturbed in MODEL_GATES,
            )
        else:
            rs.valve.observe(
                min(dt, MAX_TICK_S),
                flowing=relay_flow,
                eligible=called,
                offset=trv_now.get(rc.id),
            )
        # Leaking valve (spec 7, "rise with valve closed"): the radiator warms while the
        # valve should be shut. Needs a fresh room sensor to tell the radiator from the
        # room, and no heat source or disturbance that can warm the TRV on its own.
        rs.valve.observe_shut(
            min(dt, MAX_TICK_S),
            flowing=relay_flow,
            shut=rc.role is RoomRole.NORMAL
            and inp.temperature is not None
            and inp.temperature_age_s <= ROOM_SENSOR_STALE_S
            and inp.trv_available
            and inp.trv_heating is False
            and not (rs.calling or rs.topup)
            and rs.closed_since is not None
            and st.flow_since is not None
            and rs.closed_since <= st.flow_since  # shut since before this flow began
            and now - rs.closed_since >= LEAK_SETTLE_S
            and rs.dist.learning_blocked(now) not in LEAK_BLIND_GATES,
            offset=trv_now.get(rc.id),
        )

        delta_out = (temp - out) if (temp is not None and out is not None) else None
        rs.residual = (
            rs.est.residual(rs.slope, rs.drive, delta_out)
            if rs.slope is not None and delta_out is not None
            else None
        )
        raised = disturbance.update(
            rs.dist,
            rc,
            now,
            temperature=None if restored else temp,
            humidity=inp.humidity,
            window_open=inp.window_open,
            fire_switch=inp.fire_switch,
            slope_kph=rs.slope,
            # A model in doubt after a re-learn is not trusted to call heat extra.
            residual_kph=rs.residual if rs.est.doubt == 0 else None,
            drive=rs.drive,
            closed_for_s=now - rs.closed_since if rs.closed_since is not None else 0.0,
            confidence=rs.est.confidence,
            heat_known=heat_known,
            radiator_warm_k=_radiator_warm_k(rc, inp),
        )
        for flag in raised:
            reasons.append(
                Reason(
                    f"disturbance.{flag}", f"{rc.name}: {flag.replace('_', ' ')} detected", rc.id
                )
            )

        # Arrival lag: time from flow start to a clear TRV internal rise.
        if flow_started and heating and inp.trv_temperature is not None:
            rs.lag_probe = (now, inp.trv_temperature)
        if rs.lag_probe is not None:
            t0, base = rs.lag_probe
            if not flowing or now - t0 > LAG_TIMEOUT_S:
                rs.lag_probe = None
            elif inp.trv_temperature is not None and inp.trv_temperature >= base + LAG_RISE_K:
                rs.lag_samples = (rs.lag_samples + [now - t0])[-LAG_SAMPLES:]
                rs.lag_probe = None

        # Learning gates (spec 4.6): disturbances first, then whether the data is usable.
        held = rs.dist.learning_blocked(now)
        data_gate = None
        if st.no_heat.active:
            data_gate = "no_heat"  # the model would learn that radiators do nothing
        elif not heat_known:
            data_gate = "heat_unknown"  # no evidence of when the radiators got heat
        elif rs.valve.untrusted:
            data_gate = "valve_untrusted"
        elif rs.valve.leaking:
            data_gate = "valve_leaking"
        elif now < rs.rejected_until:
            data_gate = "valve_rejected"
        elif temp is None or rs.slope is None or delta_out is None:
            data_gate = "no_data"
        elif now < rs.fallback_until and not cfg.learning.learn_on_trv_fallback:
            # The TRV reads its radiator as much as the room (spec 4.6, 7).
            data_gate = "sensor_stale"
        elif not inp.trv_available:
            data_gate = "trv_offline"
        elif recovering:
            data_gate = "store_recovery"
        elif now - rs.setpoint_changed_at < SETPOINT_SETTLE_S:
            data_gate = "setpoint_change"
        gate = held or data_gate
        rs.learning_gate = gate
        relearns = rs.est.relearns
        if gate is None:
            if rs.est.update(rs.slope, rs.drive, delta_out, at=(now, snap.minute_of_day)):
                rs.learned.note(seen.key, snap.day, st.code_version)
        elif held == WATCHED_GATE and data_gate is None and not sunny:
            # Held back on the model's own say-so. Change detection still sees it, so
            # a model that is wrong is re-learned rather than paused for good, once the
            # misfit persists across days at other times (sun is at the same time).
            rs.est.watch(rs.slope, rs.drive, delta_out, at=(now, snap.minute_of_day))
        if rs.est.relearns != relearns:
            # Change detection (spec 4.3): the model no longer fits; re-learn it. What
            # its residual flagged was the model, not extra heat.
            rs.dist.forget_residual(now)
            reasons.append(
                Reason(
                    "learning.relearn",
                    f"{rc.name}: heating no longer matches what was learned, re-learning",
                    rc.id,
                )
            )

        # Demand latch.
        hyst = _hysteresis_k(cfg, rc)
        # Comfort counts only on a reading of the room: on the TRV fallback the TRV reads
        # its radiator, or repeats the last value it was sent (spec 7).
        if temp is not None and not rs.dist.fire and not fallback:
            below[rc.id] = temp < _target(cfg, snap, inp) - bcfg.comfort_limit_k
        # Fail warm (spec 7): a room whose TRV is offline still counts on a fresh room
        # sensor, unless heat has not warmed it (its valve may be stuck shut).
        offline_ok = False
        if inp.trv_available:
            rs.offline_call, rs.offline_stalled = None, False
        elif _room_sensor_fresh(rc, inp) and temp is not None and not rs.offline_stalled:
            offline_ok = True
            if rs.calling:
                start, heat_s = rs.offline_call or (temp, 0.0)
                # Only heat the relay or burner shows counts (`heat_known`): a dry run's
                # unsent call would otherwise drop the room for not warming.
                heat_s += min(dt, MAX_TICK_S) if flowing and heat_known else 0.0
                rs.offline_call = (start, heat_s)
                if heat_s >= OFFLINE_FLOW_S and temp < start + OFFLINE_RISE_K:
                    rs.offline_stalled, offline_ok = True, False
            else:
                rs.offline_call = None
        if rs.offline_stalled:
            alerts.append(
                Reason(
                    "valve.offline_no_warming",
                    f"{rc.name}: TRV offline and the room is not warming: "
                    "left out of demand until the TRV is back",
                    rc.id,
                )
            )
        elif offline_ok:
            reasons.append(
                Reason(
                    "room.trv_offline",
                    f"{rc.name}: TRV offline, still heated on the room sensor",
                    rc.id,
                )
            )
        excluded = temp is None or rs.dist.fire or not (inp.trv_available or offline_ok)
        if excluded:
            rs.calling = False
            rs.topup = rs.extend = False
        else:
            if fallback:
                rs.topup = rs.extend = False  # a heat sink only as the last resort
            gap = target - temp
            if not rs.calling and gap > hyst:
                rs.calling = True
            elif rs.calling and gap <= 0.0:
                rs.calling = False
            if rs.topup and temp >= _topup_target(target, rs.topup_base or temp):
                rs.topup = rs.extend = False
        rs.gave_up = rs.gave_up and rs.calling

    if unconfirmed and not hard_frost:
        if any(frost_rooms - {rc.id} for rc in unconfirmed):
            hard_frost = True
        else:
            for rc in unconfirmed:
                alerts.append(
                    Reason(
                        "sensor.frost_unconfirmed",
                        f"{rc.name}: room sensor reads below {bcfg.hard_frost_c:.0f} °C "
                        "but nothing else agrees: frost protection only, no hard frost",
                        rc.id,
                    )
                )

    # Out of oil or burner lockout (spec 7): alert, keep calling, stop learning. Judged
    # on the call for heat, not on the burner: a burner that never lights is the fault.
    st.no_heat.update(
        now,
        relay_on=snap.heating_relay,
        flowing=relay_flow,
        any_open=any_open,
        trv_readings=trv_now,
        passive_readings=passive_now,
        rooms_warming=rooms_warming,
    )
    if st.no_heat.active:
        alerts.append(Reason("boiler.no_heat", NO_HEAT_MESSAGE))
    # Judge valves only when heat is reaching other radiators.
    house_heat = not st.no_heat.active and any(rs.valve.rose for rs in st.rooms.values())
    for rc in cfg.rooms:
        rs = st.rooms.get(rc.id)
        if rs is None:
            continue
        inp = snap.rooms.get(rc.id, RoomInput())
        if inp.trv_on_room_sensor and rc.role is RoomRole.NORMAL:
            others = [
                o.valve.rose
                for rid, o in st.rooms.items()
                if rid != rc.id and o.valve.eligible_s >= STUCK_AFTER_S
            ]
            rs.valve.judge_room(house_heat and 2 * sum(others) >= len(others))
        else:
            rs.valve.judge(house_heat)
        if rs.valve.untrusted:
            alerts.append(
                Reason("valve.stuck", f"{rc.name} radiator not warming: check the valve", rc.id)
            )
        if rs.valve.leaking:
            alerts.append(
                Reason(
                    "valve.leaking",
                    f"{rc.name} radiator warming with its valve shut: check the valve",
                    rc.id,
                )
            )

    # --- 5: boiler demand, pooling, open path ------------------------------------------
    guard = st.boiler
    # Hand-back (spec 5.7): adopt a relay someone else switched (the Shelly watchdog
    # while Radiate was away, a manual switch), before deciding anything with it.
    if snap.relay_follows_commands:
        unseen = max(snap.heating_relay_unseen_s, st.relay_unseen_s)
        adopted = guard.adopt(
            now,
            relay_on=snap.heating_relay,
            age_s=snap.heating_relay_age_s,
            unseen_s=unseen,
        )
        if adopted is not None:
            reasons.append(_adopt_reason(adopted, unseen))
    st.relay_unseen_s = 0.0
    heating_allowed = snap.mode is not Mode.OFF or frost
    if guard.state in (BoilerState.IDLE, BoilerState.REST):
        for rs in st.rooms.values():
            rs.topup = rs.extend = False

    calling = [rc for rc in cfg.rooms if rc.controllable and st.rooms[rc.id].calling]
    alloc = _allocate(cfg, snap, st, calling)
    max_gap = max(
        (st.rooms[rc.id].target - st.rooms[rc.id].temperature for rc in calling), default=0.0
    )
    # A room still short when its warm period begins keeps the right to fire that optimum
    # start gave it; otherwise eco would leave it waiting, up to the whole period.
    preheat = any(st.rooms[rc.id].preheating for rc in calling)
    late = [rc for rc in calling if st.rooms[rc.id].late]
    predicted_burn_s = alloc.t_star_h * 3600 if calling else 0.0
    _update_solo(cfg, st, eco, reasons)
    st.pooled_demand_s = _pooled_demand_s(st, calling, eco)
    worth_a_burn = POOL_BURNS * bcfg.min_burn_s
    if not eco:
        # Any calling room past the comfort limit, or a long enough predicted burn.
        burn_s = predicted_burn_s
        if any(st.rooms[rc.id].gave_up for rc in calling):
            burn_s = _allocate(cfg, snap, st, calling, for_demand=True).t_star_h * 3600
        demand = max_gap > bcfg.comfort_limit_k or burn_s >= worth_a_burn
    else:
        # Eco: rooms fire the boiler together. A room on its own waits until it is
        # past its solo threshold (spec 5.8), or until other rooms join it. Once the
        # valves are opening, a reading 0.1 K higher does not call the start off.
        pooled = worth_a_burn * (ECO_LEAD_HOLD if guard.state is BoilerState.LEAD else 1.0)
        demand = st.pooled_demand_s >= pooled or any(st.rooms[rc.id].solo for rc in calling)
    if demand:
        for rs in st.rooms.values():
            rs.gave_up = False  # worth a burn anyway: the ordinary rules hold
    want_fire = heating_allowed and bool(calling) and (demand or frost or preheat or bool(late))
    if want_fire and not (demand or frost or preheat) and guard.state is BoilerState.IDLE:
        for rc in late:
            rs = st.rooms[rc.id]
            reasons.append(
                Reason(
                    "demand.late",
                    f"{rc.name}: not warm yet for the period that has begun, "
                    f"heating to {rs.target:.1f} °C",
                    rc.id,
                    values={"temperature_c": rs.temperature, "target_c": rs.target},
                )
            )
    if hard_frost:
        want_fire = True
    if not want_fire and calling and heating_allowed and eco and guard.state is BoilerState.IDLE:
        for rc in calling:
            if st.rooms[rc.id].use is RoomUse.SETBACK:
                reasons.append(
                    Reason(
                        "demand.setback",
                        f"{rc.name}: not in use now, takes heat only when the boiler is already on",
                        rc.id,
                    )
                )
                continue
            reasons.append(
                Reason(
                    "demand.pooled",
                    f"{rc.name}: calling, waiting for more rooms to share a burn (eco)",
                    rc.id,
                    values={"pooled_demand_min": st.pooled_demand_s / 60},
                )
            )

    # Burn extension and minimum-burn tail: keep useful sinks open rather than stopping.
    if guard.state is BoilerState.FIRING and not calling and heating_allowed:
        if st.topup_burn != guard.burn_started_at:
            st.topup_burn = guard.burn_started_at
            horizon_h = (bcfg.min_off_s + 15 * 60) / 3600
            for rc in _topup_candidates(cfg, snap, st):
                rs = st.rooms[rc.id]
                if eco and rs.use is RoomUse.SETBACK:
                    continue  # burn extension tops up rooms in use only (spec 5.8)
                drop = max(0.0, (rs.est.b * (rs.temperature - out) - rs.est.d) * horizon_h)
                if rs.temperature - drop < rs.target - cfg.hysteresis_k:
                    rs.topup = rs.extend = True
                    rs.topup_base = rs.temperature
                    reasons.append(
                        Reason(
                            "boiler.topup",
                            f"{rc.name}: topped up to avoid a second burn soon",
                            rc.id,
                        )
                    )
    if guard.state in (BoilerState.LEAD, BoilerState.FIRING) and (
        heating_allowed or guard.external
    ):
        # Heat sinks while there is real demand, and during the minimum-burn tail.
        if (
            calling
            or any(st.rooms[r].extend for r in st.rooms)
            or guard.burn_elapsed(now) < bcfg.min_burn_s
        ):
            _ensure_sink(cfg, snap, st, reasons, eco)

    active = [
        rc
        for rc in cfg.rooms
        if rc.controllable and (st.rooms[rc.id].calling or st.rooms[rc.id].topup)
    ]
    if active != calling:
        alloc = _allocate(cfg, snap, st, active)
    st.allocation = alloc
    st.supply = (
        alloc.supply if active else supply_factor(0.0, cfg.supply_kappa, cfg.bypass_equivalent)
    )

    # Heat-sink rooms never keep the burner on; only real calls and burn extensions do.
    # In eco a setback room keeps only a burn it needs itself (spec 5.8).
    keeping = [
        rc
        for rc in active
        if (st.rooms[rc.id].calling and _keeps_burn(st.rooms[rc.id], eco)) or st.rooms[rc.id].extend
    ]
    want_stop = not keeping or not heating_allowed
    force_stop = not any_trv
    if force_stop:
        alerts.append(
            Reason(
                "safe_mode.no_trvs", "No TRVs reachable: safe mode, boiler stops after minimum burn"
            )
        )
        want_fire = want_fire and hard_frost
    # Short-cycling from outside Radiate (spec 5.6, 7): a longer minimum off for 24 h.
    sc = st.short_cycle
    sc.update(
        now, relay_on=snap.heating_relay, min_burn_s=bcfg.min_burn_s, base_off_s=bcfg.min_off_s
    )
    guard_cfg = bcfg
    if sc.extra_off_s > 0:
        guard_cfg = dataclasses.replace(bcfg, min_off_s=sc.min_off_s(bcfg.min_off_s))
        alerts.append(Reason("boiler.short_cycle", sc.message(bcfg.min_off_s)))
    prev_state = guard.state
    # In safe mode a burn Radiate has not commanded (the watchdog's) is left alone: the
    # guard follows the relay until it is seen off.
    own = guard.commanded
    relay = guard.step(
        guard_cfg,
        now,
        want_fire=want_fire,
        want_stop=want_stop and (own or not force_stop),
        hard_frost=hard_frost,
        force_stop=force_stop and own,
    )
    # Hand the boiler to the watchdog in safe mode, unless Radiate is in a valve lead
    # or finishing a burn it commanded (spec 7).
    handover = force_stop and not (
        guard.state is BoilerState.LEAD or (guard.state is BoilerState.FIRING and guard.commanded)
    )
    if guard.state is BoilerState.FIRING and not handover:
        guard.commanded = True  # Radiate asserts the relay from this tick on
    sc.commanded = relay

    # Oil and runtime accounting, arrival spread for the balance score (spec 5.6, 9).
    day_summary = st.ledger.update(
        now,
        snap.day,
        relay_on=snap.heating_relay,
        firing=guard.state is BoilerState.FIRING,
        calling={rc.id for rc in calling if rc.role is RoomRole.NORMAL},
        below=below,
        minute=snap.minute_of_day,
        nozzle_lph=bcfg.nozzle_lph,
        relay_observed=snap.relay_observed,
        live=snap.relay_follows_commands,
        heating_burner=snap.heating_burner,
        store_burner=snap.store_burner,
        relay_unread=snap.relay_unread,
        no_heat=st.no_heat.active,
    )
    if st.ledger.today.unread_alert:
        alerts.append(Reason("metering.unread", UNREAD_MESSAGE))
    # Savings (spec 5.9): the interval since the last tick belongs to the day it started
    # in, as in the ledger, so the meter takes it before the day closes. Never feeds back.
    st.savings.update(
        min(dt, SAVINGS_TICK_S),
        outdoor_c=snap.outdoor,
        baseline=snap.baseline,
        rooms=_savings_samples(cfg, snap, st),
    )
    if day_summary is not None:
        day_summary["savings"] = st.savings.close()
    if guard.state is not prev_state:
        reasons.append(
            _boiler_reason(
                prev_state, guard.state, len(calling), predicted_burn_s, max_gap, st.pooled_demand_s
            )
        )

    # --- 6: openings ---------------------------------------------------------------------
    firing = guard.state in (BoilerState.LEAD, BoilerState.FIRING)
    # Heat reaching the radiators. Only when the relay or burner shows it (`heat_known`):
    # in a dry run without metering the relay is Radiate's own unsent command, so a TRV
    # idling then is not disagreeing with any heat.
    burning = guard.state is BoilerState.FIRING and flowing and heat_known
    valves: dict[str, ValveAction] = {}
    for rc in cfg.rooms:
        if not rc.controllable:
            continue
        rs = st.rooms[rc.id]
        inp = snap.rooms.get(rc.id, RoomInput())
        if rc.id in implausible:
            inp = dataclasses.replace(inp, temperature=None, sensor_missing_s=None)
        target = rs.target
        want_heat = rs.calling or rs.topup
        if rs.dist.fire:
            opening = 0
            reasons.append(
                Reason(
                    "room.fire", f"{rc.name}: fire lit, radiator closed and learning paused", rc.id
                )
            )
        elif firing and want_heat and rc.id in alloc.openings:
            opening = alloc.openings[rc.id] if cfg.balancing else 100
            if guard.state is BoilerState.FIRING:
                _record_lockshield(rs, opening)
        else:
            opening = rs.lockshield

        ext = (
            inp.temperature
            if rc.role is RoomRole.NORMAL
            and inp.temperature is not None
            and inp.temperature_age_s <= ROOM_SENSOR_STALE_S
            else None
        )
        heat = want_heat and firing and not rs.dist.fire
        _watch_trv(rc, rs, inp, now, watch=heat and rs.calling and burning, alerts=alerts)
        # What the TRV compares its setpoint with: its own sensor in an internal-sensor
        # room, otherwise the room sensor sent to it (or Radiate's best estimate).
        reading = inp.trv_temperature if rc.role is RoomRole.INTERNAL_SENSOR_ONLY else ext
        if reading is None:
            reading = rs.temperature
        trv_setpoint = _trv_setpoint(rc, rs, target, heat, reading)
        # Quiet hours (spec 5.10): the room's opening limit and setpoint are written once
        # as they start and held until they end, unless it heats (frost, override, or
        # the last heat sink left). Only the external temperature keeps going out.
        hold = rs.quiet and not want_heat and not rs.dist.fire
        if hold and rs.quiet_hold and rs.written is not None:
            opening, trv_setpoint = rs.written.opening, rs.written.setpoint
        action = ValveAction(rc.id, trv_setpoint, opening, 100, ext)
        if rc.actuation_enabled and inp.trv_available:
            valves[rc.id] = _discipline(rs, action, now, restart=want_heat != rs.wanted_heat)
        rs.wanted_heat = want_heat
        rs.quiet_hold = hold and rs.written is not None
        if rs.learning_gate in (
            "fire",
            "fire_holdoff",
            "window",
            "shower",
            "cooker_spike",
            "store_recovery",
            "sensor_stale",
        ):
            reasons.append(
                Reason(
                    "learning.paused",
                    f"{rc.name}: learning paused ({rs.learning_gate.replace('_', ' ')})",
                    rc.id,
                )
            )
        if rc.id in quiet_held and not rs.calling and not rs.topup:
            # Last, so it is the room's reason in the API: why it is not heating.
            until = quiet_until(snap, inp) or 0
            floor = min(inp.setpoint, bcfg.damp_floor_c)
            reasons.append(
                Reason(
                    "demand.quiet_hours",
                    f"{rc.name}: quiet hours until {clock_text(until)}, "
                    f"heating only below {floor:.0f} °C",
                    rc.id,
                    values={"until_min": float(until), "floor_c": floor},
                )
            )
        if _on_trv_fallback(rc, rs):
            # Last, so it is the room's reason in the API: why it heats no further.
            why = (
                "room sensor reading not trusted"
                if rc.id in implausible
                else "no reading from its room sensor"
            )
            reasons.append(
                Reason(
                    "demand.sensor_stale",
                    f"{rc.name}: {why}, heating only below {rs.target:.0f} °C",
                    rc.id,
                    values={"floor_c": rs.target},
                )
            )

    # --- 7: hot-water store --------------------------------------------------------------
    store = snap.store_boost or any(a <= snap.minute_of_day < b for a, b in cfg.store.windows)

    return Actions(
        valves=valves,
        heating_relay=relay,
        store_relay=store,
        boiler_state=guard.state,
        reasons=reasons,
        alerts=alerts,
        safe_mode=force_stop,
        watchdog_handover=handover,
        day_summary=day_summary,
    )


def _update_solo(cfg: HouseConfig, st: EngineState, eco: bool, reasons: list[Reason]) -> None:
    """Each calling room's solo latch (spec 5.8). Eco only; cleared when not calling.

    A room with room use latches when it passes its solo threshold and keeps the latch
    until it stops calling. A room without room use has no latch: it is solo while it
    is below its threshold, the eco limit of spec 5.3.
    """
    bcfg = cfg.boiler
    for rc in cfg.rooms:
        rs = st.rooms.get(rc.id)
        if rs is None:
            continue
        if not eco or not rs.calling or rs.temperature is None:
            rs.solo = False
            continue
        below = rs.temperature < solo_threshold_c(rs.target, rs.use, bcfg)
        if rs.use is None:
            rs.solo = below
        elif below and not rs.solo:
            rs.solo = True
            if rs.use is RoomUse.SETBACK:
                reasons.append(
                    Reason(
                        "demand.floor",
                        f"{rc.name}: down to {rs.temperature:.1f} °C, "
                        f"heating to {rs.target:.1f} °C",
                        rc.id,
                        values={"temperature_c": rs.temperature, "target_c": rs.target},
                    )
                )


def _keeps_burn(rs: RoomState, eco: bool) -> bool:
    """Can this calling room keep the burner on? In eco a setback room keeps only a
    burn it needs itself: past its solo threshold, or heating ahead of its warm period.
    In either mode a room whose held warm-up ran out of time (`gave_up`) keeps none."""
    if not rs.gave_up and not (eco and rs.use is RoomUse.SETBACK):
        return True
    return rs.solo or rs.preheating


def _demand_gain(rs: RoomState) -> float:
    """The heating gain demand is judged with. A held warm-up that got nowhere lowers the
    learned gain, which would count as more demand, so a room that gave up on one keeps
    the gain it had when its warm period began."""
    return max(rs.est.a, rs.late_gain) if rs.gave_up else rs.est.a


def _pooled_demand_s(st: EngineState, calling: list[RoomConfig], eco: bool = False) -> float:
    """Pooled demand (spec 5.3): the full radiator output the calling rooms need
    between them, as seconds, each room's gap divided by its heating gain. A room that
    warms quickly needs little of the burner per kelvin, so it counts for less. In eco
    a setback room does not count (spec 5.8)."""
    total_h = 0.0
    for rc in calling:
        rs = st.rooms[rc.id]
        if eco and rs.use is RoomUse.SETBACK:
            continue
        if rs.temperature is not None:
            total_h += max(0.0, rs.target - rs.temperature) / max(_demand_gain(rs), 1e-6)
    return total_h * 3600


def _preheat_due(
    cfg: HouseConfig, rs: RoomState, inp: RoomInput, temp: float, out: float, eco: bool = False
) -> bool:
    """Optimum start: is it time to heat towards the next scheduled setpoint?

    In eco a room with room use may have waited down to its damp floor, so it may look
    further ahead (PREHEAT_USE_MAX_S, spec 5.8). A horizon from the input wins.
    """
    nxt, in_s = inp.next_setpoint, inp.next_setpoint_in_s
    if inp.preheat_max_s is not None:
        horizon = inp.preheat_max_s
    elif eco and inp.use is not None:
        horizon = PREHEAT_USE_MAX_S
    else:
        horizon = PREHEAT_MAX_S
    if nxt is None or in_s is None or in_s > horizon or nxt <= temp + cfg.hysteresis_k:
        return False
    need_s = warm_up_s(cfg, rs, temp, nxt, out)
    return need_s is None or need_s >= in_s


def _track_warm_up(
    cfg: HouseConfig,
    rc: RoomConfig,
    rs: RoomState,
    inp: RoomInput,
    temp: float,
    out: float,
    due: bool,
    now: float,
) -> None:
    """Remember a warm-up optimum start has due, until the room gets there (spec 6).

    Optimum start only looks ahead, so a warm-up that quiet hours held back, or that ran
    out of time, used to be forgotten the minute its warm period began. It is remembered
    through quiet hours, and dropped when the room is warm enough, when it is no longer
    due before the period, or when the setpoint falls again.

    Once the period has begun it has LATE_MARGIN times the warm-up planned then, within
    LATE_MAX_S, and longer only while it is still warming. After that, or if its valve is
    flagged as stuck, it is an ordinary calling room again (`RoomState.gave_up`).
    """
    if due:
        rs.warm_up_to, rs.late_until, rs.gave_up = inp.next_setpoint, None, False
        return
    if rs.warm_up_to is None:
        return
    gap = inp.setpoint - temp
    begun = inp.setpoint >= rs.warm_up_to - 0.05
    if not begun or gap <= 0 or (gap <= _hysteresis_k(cfg, rc) and not rs.calling):
        rs.warm_up_to = rs.late_until = None
        return
    if rs.quiet:
        return  # its time starts when the quiet hours end
    if rs.late_until is None:
        planned = warm_up_s(cfg, rs, temp, inp.setpoint, out)
        allowed = LATE_MAX_S if planned is None else min(LATE_MAX_S, LATE_MARGIN * planned)
        rs.late_until, rs.late_gain = now + allowed, rs.est.a
    warming = rs.slope is not None and rs.slope >= ROOM_RISE_KPH
    if rs.valve.untrusted or (now >= rs.late_until and not warming):
        rs.gave_up = rs.calling
        rs.warm_up_to = rs.late_until = None


def preheat_supply(cfg: HouseConfig, open_rooms: float | None = None) -> float:
    """The supply factor optimum start assumes: most of the house heats at once
    (mornings), so it is low. `open_rooms` gives it for that many open radiators instead."""
    if open_rooms is None:
        open_rooms = PREHEAT_OPEN_SHARE * sum(1 for r in cfg.rooms if r.controllable)
    return supply_factor(open_rooms, cfg.supply_kappa, cfg.bypass_equivalent)


def warm_up_s(cfg: HouseConfig, rs: RoomState, temp: float, to: float, out: float) -> float | None:
    """How long optimum start allows for a room to warm from `temp` to `to` with `out`
    outside: the time at the room model's warming rate, with a margin, plus the arrival
    lag and the valve lead. None when the model says the room barely warms at all, so
    optimum start starts as soon as the change is within its horizon."""
    rate = rs.est.a * preheat_supply(cfg) - rs.est.b * (temp - out) + rs.est.d
    if rate <= 0.05:
        return None
    gap = max(0.0, to - temp)
    return gap / rate * 3600 * PREHEAT_MARGIN + rs.arrival_lag_s + cfg.boiler.valve_lead_s


def _trv_step(value: float, up: bool = False) -> float:
    """A setpoint the TRVZB accepts: a 0.5 K step within its 4 to 35 °C range."""
    steps = math.ceil(value * 2 - 1e-9) if up else round(value * 2)
    return max(TRV_MIN_C, min(TRV_MAX_C, steps / 2))


def _trv_setpoint(
    rc: RoomConfig, rs: RoomState, target: float, heat: bool, reading: float | None
) -> float:
    """The setpoint to send, in the frame of the reading the TRV compares it with.

    A normal room's TRV compares its setpoint with the room sensor (sent as its
    external temperature), so the room's target goes out as it is. An internal-sensor
    room's TRV compares it with its own reading, which Radiate takes as room - bias,
    so the target goes out as target - bias. `heat`: Radiate wants the valve open now.
    `reading`: the temperature the TRV is comparing with, if known.
    """
    internal = rc.role is RoomRole.INTERNAL_SENSOR_ONLY
    frame = -rc.trv_bias_k if internal else 0.0
    if not heat:
        return _trv_step(target + frame)
    base = _topup_target(target, rs.topup_base) if rs.topup else target
    # A learned bias is not a whole number of 0.5 K steps: round up so the TRV's
    # hysteresis band stays above the reading at which Radiate calls.
    setpoint = _trv_step(base + frame + CALL_BIAS_K + rs.trv_nudge_k, up=internal)
    if rs.trv_nudge_k > 0:
        setpoint = min(setpoint, _trv_step(target + frame + TRV_NUDGE_MAX_K))
    if rs.topup and reading is not None:
        # A top-up or dump room is often already at or above its target, inside the
        # TRV's own hysteresis band, where the TRV would stay shut. Clear the band.
        setpoint = max(setpoint, _trv_step(reading + SINK_LEAD_K, up=True))
    return setpoint


def _implausible_sensors(
    cfg: HouseConfig, snap: Snapshot, st: EngineState, alerts: list[Reason]
) -> set[str]:
    """Normal rooms whose room sensor reading is not plausible (spec 7, fail warm).

    Out of the indoor range, or unchanged for `SENSOR_FROZEN_S` (`SENSOR_FROZEN_COLD_S`
    below frost) while the room's own TRV reading moved by `SENSOR_FROZEN_TRV_K` and at
    least half of the other rooms' sensors changed. The reading is treated as missing,
    so the room falls back to its TRV.
    """
    now = snap.now
    fresh: dict[str, float] = {}
    for rc in cfg.rooms:
        if not rc.controllable:
            continue
        inp = snap.rooms.get(rc.id, RoomInput())
        if not _room_sensor_fresh(rc, inp):
            continue
        rs = st.rooms[rc.id]
        if rs.sensor_last != inp.temperature or rs.sensor_changed_at is None:
            rs.sensor_last, rs.sensor_changed_at, rs.trv_range = inp.temperature, now, None
        trv = inp.trv_temperature
        if trv is not None and inp.trv_age_s <= TRV_STALE_S:
            lo, hi = rs.trv_range or (trv, trv)
            rs.trv_range = (min(lo, trv), max(hi, trv))
        fresh[rc.id] = inp.temperature
    out: set[str] = set()
    for rid, value in fresh.items():
        rc = cfg.room(rid)
        if not SENSOR_MIN_C <= value <= SENSOR_MAX_C:
            out.add(rid)
            alerts.append(
                Reason(
                    "sensor.implausible",
                    f"{rc.name}: room sensor reads {value:.1f} °C, outside "
                    f"{SENSOR_MIN_C:.0f} to {SENSOR_MAX_C:.0f} °C: ignored, using the TRV",
                    rid,
                )
            )
            continue
        limit = SENSOR_FROZEN_COLD_S if value < cfg.boiler.frost_c else SENSOR_FROZEN_S
        rs = st.rooms[rid]
        since = rs.sensor_changed_at
        if since is None or now - since < limit:
            continue
        if rs.trv_range is None or rs.trv_range[1] - rs.trv_range[0] < SENSOR_FROZEN_TRV_K:
            continue  # the room is steady by its TRV too
        others = [o for o in fresh if o != rid]
        moved = sum(1 for o in others if now - st.rooms[o].sensor_changed_at < limit)
        if not others or moved >= max(1, len(others) / 2):
            out.add(rid)
            alerts.append(
                Reason(
                    "sensor.implausible",
                    f"{rc.name}: room sensor unchanged for {limit / 3600:.0f} h while its "
                    "radiator and other rooms changed: ignored, using the TRV",
                    rid,
                )
            )
    return out


def _room_sensor_fresh(rc: RoomConfig, inp: RoomInput) -> bool:
    return (
        rc.role is RoomRole.NORMAL
        and inp.temperature is not None
        and inp.temperature_age_s <= ROOM_SENSOR_STALE_S
    )


def _watch_trv(
    rc: RoomConfig,
    rs: RoomState,
    inp: RoomInput,
    now: float,
    *,
    watch: bool,
    alerts: list[Reason],
) -> None:
    """The TRV disagrees (spec 7, fail warm).

    `watch`: the room is calling, its valve is open for it and heat is flowing. If its
    TRV still reports idle after a grace period, it is most likely comparing with its
    own sensor beside the radiator (no external input, or one that lapsed). Step its
    setpoint up 0.5 K every 10 minutes, at most to target + 3 K, and alert. The step-up
    holds until the room stops calling.
    """
    if not rs.calling:
        rs.trv_idle_since, rs.trv_nudge_k = None, 0.0
        return
    if not (watch and inp.trv_available and inp.trv_heating is False):
        rs.trv_idle_since = None
        return
    if rs.trv_idle_since is None:
        rs.trv_idle_since = now
    idle_s = now - rs.trv_idle_since
    if idle_s < TRV_IDLE_GRACE_S:
        return
    if now - rs.trv_nudged_at >= TRV_NUDGE_EVERY_S:
        rs.trv_nudge_k = min(TRV_NUDGE_MAX_K - CALL_BIAS_K, rs.trv_nudge_k + TRV_NUDGE_STEP_K)
        rs.trv_nudged_at = now
    alerts.append(
        Reason(
            "valve.trv_disagrees",
            f"{rc.name}: calling with heat on, but its TRV keeps its valve shut: "
            "setpoint raised. Check the TRV is using the room sensor",
            rc.id,
            values={"idle_min": idle_s / 60, "raised_k": rs.trv_nudge_k},
        )
    )


def _topup_target(target: float, temp: float | None) -> float:
    t = temp if temp is not None else target
    return max(target + TOPUP_K, min(t + 0.5, target + 1.0))


def _topup_candidates(
    cfg: HouseConfig,
    snap: Snapshot,
    st: EngineState,
    by_use: bool = False,
    quiet: bool = False,
    prefer: tuple[str, ...] = (),
    fallback: bool = False,
) -> list[RoomConfig]:
    """Rooms that may be topped up or opened as a heat sink. A room in quiet hours is
    left out (spec 5.10); with `quiet`, only rooms in quiet hours are given, those with
    a quiet window of their own last. A room on its TRV fallback is left out (spec 7);
    with `fallback`, only those rooms are given, quiet or not. Rooms in `prefer` come
    first, in its order."""
    out = []
    for rc in cfg.rooms:
        if not rc.controllable:
            continue
        rs = st.rooms[rc.id]
        inp = snap.rooms.get(rc.id, RoomInput())
        if (
            rs.calling
            or rs.topup
            or rs.dist.fire
            or rs.temperature is None
            or not inp.trv_available
            or _on_trv_fallback(rc, rs) is not fallback
            or (not fallback and rs.quiet is not quiet)
        ):
            continue
        out.append(rc)

    # Preferred rooms first (spec 5.4), then coldest relative to setpoint; with `by_use`,
    # rooms in use first (spec 5.8). Without room use every rank is 0, so the order is
    # the same as without `by_use`.
    def key(rc: RoomConfig) -> tuple[int, int, int, float]:
        rs = st.rooms[rc.id]
        rank = prefer.index(rc.id) if rc.id in prefer else len(prefer)
        own = 1 if quiet and rc.quiet_hours is not None else 0
        return (rank, own, _SINK_RANK[rs.use] if by_use else 0, rs.temperature - rs.target)

    out.sort(key=key)
    return out


def _ensure_sink(
    cfg: HouseConfig, snap: Snapshot, st: EngineState, reasons: list[Reason], eco: bool = False
) -> None:
    """Open-path guarantee (spec 5.4): enough open radiators for the burner's heat.
    In eco, rooms in use first, then occasional, then setback (spec 5.8)."""

    def sink() -> float:
        total = cfg.bypass_equivalent
        for rc in cfg.rooms:
            if not rc.controllable or not snap.rooms.get(rc.id, RoomInput()).trv_available:
                continue  # an offline TRV's valve may be shut
            if st.rooms[rc.id].calling or st.rooms[rc.id].topup:
                total += 1.0  # allocation floors keep each open room near full flow fraction
        return total

    if sink() >= cfg.sink_min:
        return
    # Preferred heat sinks (spec 5.4): the house's list for quiet hours while the house
    # window holds, its other list otherwise.
    prefer = cfg.heat_sinks_quiet if snap.quiet_until_min is not None else cfg.heat_sinks
    for rc in _topup_candidates(cfg, snap, st, by_use=eco, prefer=prefer):
        rs = st.rooms[rc.id]
        rs.topup = True
        rs.topup_base = rs.temperature
        reasons.append(
            Reason("boiler.dump_room", f"{rc.name}: opened as a heat sink for the burner", rc.id)
        )
        if sink() >= cfg.sink_min:
            return
    # Rooms in quiet hours are never a heat sink while another room can be (spec 5.10).
    # With none left, the open-path guarantee wins over quiet: the burner must not fire
    # into shut valves, so the quiet rooms open last, in the usual order.
    for rc in _topup_candidates(cfg, snap, st, by_use=eco, quiet=True, prefer=prefer):
        rs = st.rooms[rc.id]
        rs.topup = True
        rs.topup_base = rs.temperature
        reasons.append(
            Reason(
                "boiler.quiet_sink",
                f"{rc.name}: opened in quiet hours as the last heat sink for the burner",
                rc.id,
            )
        )
        if sink() >= cfg.sink_min:
            return
    # A room without a trusted reading (spec 7) is never a heat sink for its own sake,
    # only when nothing else is left, for the same reason.
    for rc in _topup_candidates(cfg, snap, st, by_use=eco, prefer=prefer, fallback=True):
        rs = st.rooms[rc.id]
        rs.topup = True
        rs.topup_base = rs.temperature
        reasons.append(
            Reason(
                "boiler.fallback_sink",
                f"{rc.name}: opened as the last heat sink for the burner, "
                "its room sensor not trusted",
                rc.id,
            )
        )
        if sink() >= cfg.sink_min:
            return


def _allocate(
    cfg: HouseConfig,
    snap: Snapshot,
    st: EngineState,
    rooms: list[RoomConfig],
    *,
    for_demand: bool = False,
) -> Allocation:
    """Share the flow between `rooms`. `for_demand`: only to judge whether a burn is
    worth it (`_demand_gain`); the valves always open for the gain as learned."""
    items = []
    out = snap.outdoor
    for rc in rooms:
        rs = st.rooms[rc.id]
        target = rs.target
        if rs.topup:
            target = _topup_target(target, rs.topup_base)
        temp = rs.temperature if rs.temperature is not None else target
        net_loss = rs.est.b * (temp - (out if out is not None else temp)) - rs.est.d
        items.append(
            AllocRoom(
                id=rc.id,
                gap_k=max(0.05, target - temp),
                a=_demand_gain(rs) if for_demand else rs.est.a,
                net_loss_kph=net_loss,
                sets_pace=rc.role is RoomRole.NORMAL and not rs.topup,
                deadline_h=rs.deadline_s / 3600 if rs.deadline_s is not None else None,
            )
        )
    return allocate(
        items,
        kappa=cfg.supply_kappa,
        bypass=cfg.bypass_equivalent,
        floor=cfg.opening_floor,
        horizon_max_h=cfg.comfort_horizon_s / 3600,
    )


def _record_lockshield(rs: RoomState, opening: int) -> None:
    hist = rs.lockshield_hist
    for i in range(101):
        hist[i] *= LOCKSHIELD_DECAY
    hist[max(0, min(100, opening))] += 1.0


def _discipline(
    rs: RoomState, action: ValveAction, now: float, restart: bool = False
) -> ValveAction:
    """Write discipline (spec 4.5): small or frequent opening changes are held back.

    A change under MIN_OPENING_STEP is skipped, and at most one opening write goes out
    per OPENING_WRITE_INTERVAL_S unless the change is BIG_OPENING_STEP or more or the new
    limit is 0. A lower limit also waits OPENING_HOLD_S after the last write, unless the
    room has just started or stopped wanting heat (`restart`) or the new limit is 0.
    """
    prev = rs.written
    if prev is not None:
        change = abs(action.opening - prev.opening)
        since = now - rs.opening_written_at
        recent = since < OPENING_WRITE_INTERVAL_S and change < BIG_OPENING_STEP
        lower = 0 < action.opening < prev.opening
        held = lower and not restart and since < OPENING_HOLD_S
        if change < MIN_OPENING_STEP or (action.opening != 0 and (recent or held)):
            action.opening = prev.opening
        elif action.opening != prev.opening:
            if action.opening <= prev.opening - CLOSE_BUMP and action.opening > 0:
                action.pre_opening = min(100, action.opening + CLOSE_BUMP)
            rs.opening_written_at = now
    else:
        rs.opening_written_at = now
    rs.written = ValveAction(
        action.room_id, action.setpoint, action.opening, action.closing, action.external_temperature
    )
    return action


def _adopt_reason(kind: str, unseen_s: float) -> Reason:
    """Why the boiler guard took on a relay state it did not command (spec 5.7)."""
    if unseen_s >= HIDDEN_RELAY_S:
        what = "burn" if kind == "burn" else "off"
        if math.isinf(unseen_s):
            return Reason(
                "boiler.relay_unseen",
                f"Boiler relay history unknown at start: minimum {what} runs from now",
            )
        return Reason(
            "boiler.relay_unseen",
            f"Boiler relay not seen for {unseen_s / 60:.0f} min: minimum {what} runs from now",
            values={"unseen_min": unseen_s / 60},
        )
    if kind == "burn":
        return Reason(
            "boiler.adopted",
            "Burner already on, started outside Radiate: kept on for at least the minimum burn",
        )
    return Reason(
        "boiler.external_stop", "Burner switched off outside Radiate: minimum off runs from now"
    )


def _boiler_reason(
    prev: BoilerState, new: BoilerState, n: int, burn_s: float, gap: float, pooled_s: float
) -> Reason:
    if new is BoilerState.LEAD:
        return Reason(
            "boiler.lead",
            f"{n} room(s) calling, predicted burn {burn_s / 60:.0f} min: opening valves",
            values={
                "rooms": n,
                "predicted_burn_min": burn_s / 60,
                "max_gap_k": gap,
                "pooled_demand_min": pooled_s / 60,
            },
        )
    if new is BoilerState.FIRING:
        return Reason("boiler.firing", "Burner called")
    if new is BoilerState.REST:
        return Reason("boiler.rest", "Rooms satisfied: burner off, minimum off time running")
    return Reason("boiler.idle", "Boiler idle")


def _savings_samples(cfg: HouseConfig, snap: Snapshot, st: EngineState) -> dict[str, RoomSample]:
    """One savings sample per controllable room, with its room use and baseline
    setpoint from the snapshot (spec 5.8, 5.9)."""
    out = {}
    for rc in cfg.rooms:
        if not rc.controllable:
            continue
        rs = st.rooms[rc.id]
        inp = snap.rooms.get(rc.id, RoomInput())
        out[rc.id] = RoomSample(
            temperature_c=rs.temperature,
            comfort=not _on_trv_fallback(rc, rs),
            setpoint_c=inp.setpoint,
            use=inp.use,
            baseline_c=inp.baseline_c,
            drive=rs.drive,
            a_kph=rs.est.a,
            b_per_h=rs.est.b,
        )
    return out
