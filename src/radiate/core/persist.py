"""Engine state to and from plain data, for persistence across restarts (spec 4.3, 7).

Pure: no I/O. Times in `EngineState` are on the caller's monotonic clock, which
restarts with the process, so they are stored as ages relative to `now` and restored
against the new clock, with the wall time spent down added on top. A restart in the
middle of a burn therefore still honours minimum burn, and a restart during REST
still honours minimum off. After downtime long enough for the Shelly watchdog to
take the relay, or without usable saved state, the boiler guard's timers restart from
the relay as observed on the first tick (spec 5.7 hand-back).

Kept: learned room models with their change-detection statistics (counted in learning
updates, so they need no clock), arrival lags, lockshield histograms, disturbance hold-offs,
stuck and leaking valve verdicts, the boiler guard, the short-cycle adaptation and the
day's oil and runtime totals with the last 7 days' summaries. The ledger's last tick is
kept too, so all the time from it to the first tick after a restore counts as unseen and
a long outage marks the day partial. The savings meter (the day's degree-hours and
comfort, and each room's lift) is kept in its own versioned section. Dropped: short-lived signals (reading windows, radiator drive, demand
latches, the no-heat check), which rebuild within a few ticks. Sections added after
version 1 are optional, so older saves still load.

Learned state survives upgrades (ADR-0007). Each room's learned parts carry their
provenance (`learned`). A save of an older version is brought forward by the migrations
in `MIGRATIONS`, one version at a time, and each one is reported. A save from a newer
version is not read: the caller keeps it as it is and starts from priors. A room model
parameter outside its bounds goes back to its prior on its own, keeping the others;
only a model that cannot be read at all resets the whole room to priors (spec 7).
"""

from __future__ import annotations

import copy
import math
from collections.abc import Callable
from typing import Any

from .accounting import HISTORY_DAYS
from .boiler import HIDDEN_RELAY_S, BoilerGuard
from .decide import EngineState, RoomState, new_estimator
from .disturbance import DisturbanceState
from .estimator import RoomEstimator
from .health import LEAK_WINDOW
from .provenance import UNKNOWN, Provenance
from .savings import SAVINGS_VERSION, RoomDay, SavingsMeter
from .types import BoilerState, HouseConfig

# The saved shape. Bump it when the shape changes, and add a migration from the
# version before to `MIGRATIONS`, with a fixture of the old format in tests/core/fixtures.
# 1: before provenance. 2: each room's `learned` provenance. 3: the day's burner starts for
# either circuit (`lit`, `lit_recent`) and unread relay time (`relay_unread_s`).
# 4: the day's relights, whether the burner has lit in the call under way (`call_lit`) and
# relay time left out during a no-heat alert (`no_heat_s`).
VERSION = 4
# Models carried over by a migration that cannot say how they were learned are trusted
# less: this share of the prior variance goes back (as a re-learn adds, `relearn`).
CARRY_OVER_DISCOUNT = 0.3
# The room model's parameters, for problems: (name, unit).
_PARAMS = (("heating gain a", "K/h"), ("loss rate b", "1/h"), ("steady heat d", "K/h"))
_DIST_TIMES = ("window_until", "shower_until", "fire_since", "fire_holdoff_until", "spike_until")
_CHANGE_FLOATS = ("gain_eu", "gain_uu", "gain_ee", "level_e", "level_ee")
_CHANGE_COUNTS = ("since_reset", "relearns")
_LEDGER_SECONDS = (
    "relay_s",
    "firing_s",
    "fallback_s",
    "metered_s",
    "store_firing_s",
    "relay_unread_s",
    "no_heat_s",
    "both_s",
)


def _age(t: float | None, now: float) -> float | None:
    if t is None or not math.isfinite(t) or abs(t) > 1e11:
        return None
    return now - t


def _at(age: Any, now: float, elapsed: float) -> float | None:
    if not isinstance(age, (int, float)) or not math.isfinite(age):
        return None
    return now - age - elapsed


def dump_state(st: EngineState, now: float) -> dict[str, Any]:
    rooms = {}
    for rid, rs in st.rooms.items():
        e = rs.est
        d = rs.dist
        rooms[rid] = {
            "est": {
                "theta": list(e.theta),
                "p": [list(row) for row in e.p],
                "samples": e.samples,
                "rejected": e.rejected,
                "residual_var": e.residual_var,
                # Change detection (counts of learning updates, not times).
                "change": {
                    **{k: getattr(e, k) for k in _CHANGE_FLOATS + _CHANGE_COUNTS},
                    "doubt": e.doubt,
                },
            },
            "learned": rs.learned.to_dict(),
            "lag_samples": list(rs.lag_samples),
            "lockshield_hist": list(rs.lockshield_hist),
            "dist": {
                "fire": d.fire,
                "spike_kind": d.spike_kind,
                **{k: _age(getattr(d, k), now) for k in _DIST_TIMES},
            },
            "valve": {
                "misses": rs.valve.misses,
                "untrusted": rs.valve.untrusted,
                "leak_history": list(rs.valve.leak_history),
                "leaking": rs.valve.leaking,
            },
        }
    g = st.boiler
    sc = st.short_cycle
    return {
        "version": VERSION,
        "rooms": rooms,
        "boiler": {
            "state": g.state.value,
            "since": _age(g.since, now),
            "starts": [_age(t, now) for t in g.starts],
            "burn_started_at": _age(g.burn_started_at, now),
            "external": g.external,
        },
        "health": {
            "short_cycle": {
                "starts": [_age(t, now) for t in sc.starts],
                "cut_burns": [_age(t, now) for t in sc.cut_burns],
                "extra_off_s": sc.extra_off_s,
                "until": _age(sc.until, now),
                "raised_at": _age(sc.raised_at, now),
            },
        },
        "accounting": _dump_ledger(st, now),
        "savings": _dump_savings(st.savings),
    }


_ROOM_DAY = ("dh_actual_kh", "dh_baseline_kh", "deficit_kh", "warm_min", "warm_ok_min", "read_s")
_METER = ("seen_s", "outdoor_s", "baseline_s")
# Savings section migrations: saved version to a function that returns the next version's
# shape. Empty while there is only version 1.
_SAVINGS_MIGRATIONS: dict[int, Any] = {}


def _dump_savings(m: SavingsMeter) -> dict[str, Any]:
    """The savings meter: the day so far and each room's lift. Durations and
    temperatures only, no clock times, so nothing needs shifting on restore."""
    return {
        "version": SAVINGS_VERSION,
        "rooms": {rid: {k: getattr(r, k) for k in _ROOM_DAY} for rid, r in m.rooms.items()},
        "lift_k": dict(m.lift_k),
        **{k: getattr(m, k) for k in _METER},
        "outdoor_sum_cs": m.outdoor_sum_cs,
    }


def _dump_ledger(st: EngineState, now: float) -> dict[str, Any]:
    led, t = st.ledger, st.ledger.today
    return {
        "started": led.started,
        "day": t.day,
        "burner_s": t.burner_s,
        **{k: getattr(t, k) for k in _LEDGER_SECONDS},
        "burner_starts": t.burner_starts,
        "store_starts": t.store_starts,
        "relights": t.relights,
        "call_lit": led.call_lit,
        "starts": [_age(s, now) for s in t.starts],
        "lit": [_age(s, now) for s in t.lit],
        "lit_recent": [_age(s, now) for s in led.lit_recent],
        "burns_min": list(t.burns_min),
        "spreads_min": list(t.spreads_min),
        "below_min": dict(t.below_min),
        "burn_start": _age(led.burn_start, now),
        "unseen_s": t.unseen_s,
        # The last tick, so the time Radiate is down counts as unseen (partial days).
        "last_t": _age(led.last_t, now),
        "history": list(led.history),
    }


def _numbers(raw: Any) -> list[float]:
    if not isinstance(raw, list):
        return []
    return [float(v) for v in raw if isinstance(v, (int, float)) and math.isfinite(v) and v >= 0]


def _load_ledger(st: EngineState, raw: Any, now: float, elapsed: float) -> None:
    """Today's running totals and the last days' summaries. Missing data keeps defaults."""
    if not isinstance(raw, dict) or not isinstance(raw.get("day"), int):
        return
    led = st.ledger
    t = led.today
    t.day = raw["day"]
    led.started = bool(raw.get("started", True))
    burner = raw.get("burner_s")
    if isinstance(burner, (int, float)) and math.isfinite(burner) and burner >= 0:
        t.burner_s = float(burner)
    if "relay_s" not in raw:
        # Saved before burner metering, when burner time was relay time.
        t.relay_s = t.fallback_s = t.burner_s
    for k in _LEDGER_SECONDS:
        v = raw.get(k)
        if isinstance(v, (int, float)) and math.isfinite(v) and v >= 0:
            setattr(t, k, float(v))
    for k in ("burner_starts", "store_starts", "relights"):
        v = raw.get(k)
        if isinstance(v, int) and not isinstance(v, bool) and v >= 0:
            setattr(t, k, v)
    led.call_lit = raw.get("call_lit") is not False
    t.starts = _times(raw.get("starts"), now, elapsed)
    t.lit = _times(raw.get("lit"), now, elapsed)
    led.lit_recent = _times(raw.get("lit_recent"), now, elapsed)
    t.burns_min = _numbers(raw.get("burns_min"))
    t.spreads_min = _numbers(raw.get("spreads_min"))
    below = raw.get("below_min")
    if isinstance(below, dict):
        t.below_min = {
            str(k): float(v)
            for k, v in below.items()
            if isinstance(v, (int, float)) and math.isfinite(v) and v >= 0
        }
    led.burn_start = _at(raw.get("burn_start"), now, elapsed)
    unseen = raw.get("unseen_s")
    if isinstance(unseen, (int, float)) and math.isfinite(unseen) and unseen >= 0:
        t.unseen_s = float(unseen)
    led.last_t = _at(raw.get("last_t"), now, elapsed)
    led.resumed = led.last_t is not None
    history = raw.get("history")
    if isinstance(history, list):
        led.history = [h for h in history if isinstance(h, dict)][-HISTORY_DAYS:]


def _times(raw: Any, now: float, elapsed: float) -> list[float]:
    if not isinstance(raw, list):
        return []
    return [t for t in (_at(a, now, elapsed) for a in raw) if t is not None]


def _load_health(st: EngineState, raw: Any, now: float, elapsed: float) -> None:
    """Failure-detector state. Missing (older saves) or malformed data keeps defaults."""
    if not isinstance(raw, dict):
        return
    sc_raw = raw.get("short_cycle")
    if isinstance(sc_raw, dict):
        sc = st.short_cycle
        sc.starts = _times(sc_raw.get("starts"), now, elapsed)
        sc.cut_burns = _times(sc_raw.get("cut_burns"), now, elapsed)
        extra = sc_raw.get("extra_off_s")
        until = _at(sc_raw.get("until"), now, elapsed)
        if isinstance(extra, (int, float)) and math.isfinite(extra) and until is not None:
            sc.extra_off_s = max(0.0, min(30 * 60.0, float(extra)))
            sc.until = until
        sc.raised_at = _at(sc_raw.get("raised_at"), now, elapsed)


def _load_estimator(data: Any, est: RoomEstimator, name: str, problems: list[str]) -> bool:
    """Read a saved room model into `est`. False when it cannot be read at all (wrong
    shape, not numbers); `est` is then left at its priors.

    Plausibility is judged per parameter: one outside its bounds, not finite, or with a
    negative variance goes back to its prior mean and variance, and the others are kept.
    """
    try:
        theta = [float(v) for v in data["theta"]]
        p = [[float(v) for v in row] for row in data["p"]]
        var = float(data["residual_var"])
    except (KeyError, TypeError, ValueError):
        return False
    if len(theta) != 3 or len(p) != 3 or any(len(row) != 3 for row in p):
        return False
    prior_theta = list(est.theta)
    bad = []
    for i, (lo, hi) in enumerate(est.bounds):
        param, unit = _PARAMS[i]
        row = [p[i][j] for j in range(3)] + [p[j][i] for j in range(3)]
        if not (math.isfinite(theta[i]) and lo <= theta[i] <= hi):
            why = f"{theta[i]:g} {unit} is outside {lo:g} to {hi:g}"
        elif not (all(math.isfinite(v) for v in row) and p[i][i] >= 0):
            why = "has an invalid variance"
        else:
            continue
        problems.append(f"{name}: saved {param} {why}, back to its prior")
        bad.append(i)
    for i in bad:
        theta[i] = prior_theta[i]
        for j in range(3):
            p[i][j] = p[j][i] = 0.0
        p[i][i] = est.p0_diag[i]
    est.theta = theta
    est.p = p
    est.residual_var = var if math.isfinite(var) and var > 0 else est.residual_var
    return True


def _load_change(est: RoomEstimator, raw: Any) -> None:
    """Change-detection statistics. Missing (saves from before change detection) or
    malformed data keeps the fresh statistics, which build up again in a few hours."""
    if not isinstance(raw, dict):
        return
    floats = [raw.get(k) for k in _CHANGE_FLOATS]
    counts = [raw.get(k) for k in _CHANGE_COUNTS]
    if not all(isinstance(v, (int, float)) and math.isfinite(v) for v in floats):
        return
    if not all(isinstance(v, int) and not isinstance(v, bool) and v >= 0 for v in counts):
        return
    values = dict(zip(_CHANGE_FLOATS, floats, strict=True))
    if min(values["gain_uu"], values["gain_ee"], values["level_ee"]) < 0:
        return
    for k, v in values.items():
        setattr(est, k, float(v))
    for k, v in zip(_CHANGE_COUNTS, counts, strict=True):
        setattr(est, k, v)
    doubt = raw.get("doubt")  # added with burner metering; older saves have none
    if isinstance(doubt, int) and not isinstance(doubt, bool) and doubt >= 0:
        est.doubt = doubt


def first_start_state(cfg: HouseConfig) -> EngineState:
    """Engine state for a first start, with nothing saved: priors, and the boiler
    relay's history unknown, so the guard's first tick takes its timers from the relay
    as observed (spec 5.7 hand-back). The runtime and replay both start from this."""
    st = EngineState.new(cfg)
    st.relay_unseen_s = math.inf
    return st


def load_state(
    cfg: HouseConfig, data: Any, now: float, elapsed_s: float = 0.0
) -> tuple[EngineState, list[str]]:
    """Rebuild engine state. Returns the state and a list of problems found."""
    st = EngineState.new(cfg)
    problems: list[str] = []
    version = saved_version(data)
    if version is None or version > VERSION:
        st.relay_unseen_s = math.inf  # no saved guard: the relay's history is unknown
        if version is None:
            return st, ["saved state missing or unreadable: starting from priors"]
        return st, [
            f"saved state is from a newer Radiate (format {version}, this one reads up "
            f"to {VERSION}): kept as it is, starting from priors"
        ]
    data, notes = migrate(data)
    problems.extend(notes)
    elapsed = max(0.0, float(elapsed_s))
    rooms = data.get("rooms") if isinstance(data.get("rooms"), dict) else {}
    for rc in cfg.rooms:
        if rc.id not in st.rooms or rc.id not in rooms:
            continue
        raw = rooms[rc.id]
        rs: RoomState = st.rooms[rc.id]
        est = new_estimator(rc, cfg)
        if not isinstance(raw, dict) or not _load_estimator(raw.get("est"), est, rc.name, problems):
            problems.append(f"{rc.name}: saved model unreadable, reset to priors")
            continue
        e = raw["est"]
        est.samples = _int(e.get("samples"))
        est.rejected = _int(e.get("rejected"))
        _load_change(est, e.get("change"))
        rs.est = est
        rs.learned = _load_provenance(raw.get("learned"), est, rc.name, problems)
        lags = raw.get("lag_samples", [])
        if isinstance(lags, list):
            rs.lag_samples = [float(v) for v in lags if isinstance(v, (int, float)) and v > 0][-15:]
        hist = raw.get("lockshield_hist")
        if (
            isinstance(hist, list)
            and len(hist) == 101
            and all(isinstance(v, (int, float)) and v >= 0 and math.isfinite(v) for v in hist)
        ):
            rs.lockshield_hist = [float(v) for v in hist]
        dist = raw.get("dist")
        if isinstance(dist, dict):
            d = DisturbanceState()
            d.fire = bool(dist.get("fire", False))
            if isinstance(dist.get("spike_kind"), str):
                d.spike_kind = dist["spike_kind"]
            for k in _DIST_TIMES:
                t = _at(dist.get(k), now, elapsed)
                if t is not None:
                    setattr(d, k, t)
            rs.dist = d
        valve = raw.get("valve")
        if isinstance(valve, dict):
            misses = valve.get("misses")
            if isinstance(misses, int) and not isinstance(misses, bool) and misses >= 0:
                rs.valve.misses = misses
            rs.valve.untrusted = valve.get("untrusted") is True
            history = valve.get("leak_history")
            if isinstance(history, list) and all(isinstance(v, bool) for v in history):
                rs.valve.leak_history = history[-LEAK_WINDOW:]
            rs.valve.leaking = valve.get("leaking") is True

    g = data.get("boiler")
    if isinstance(g, dict):
        try:
            state = BoilerState(g.get("state"))
        except ValueError:
            state = BoilerState.IDLE
            problems.append("boiler: unknown saved state, starting idle")
        guard = BoilerGuard(state=state)
        since = _at(g.get("since"), now, elapsed)
        guard.since = since if since is not None else now
        guard.starts = [
            t for t in (_at(a, now, elapsed) for a in g.get("starts", []) or []) if t is not None
        ]
        guard.burn_started_at = _at(g.get("burn_started_at"), now, elapsed)
        if guard.state is BoilerState.FIRING and guard.burn_started_at is None:
            guard.burn_started_at = guard.since
        if guard.state is BoilerState.LEAD:
            # Valves were opening when Radiate stopped; start the lead again.
            guard.state, guard.since = BoilerState.IDLE, now
        guard.external = guard.state is BoilerState.FIRING and g.get("external") is True
        st.boiler = guard
        if elapsed >= HIDDEN_RELAY_S:
            # Down long enough for the Shelly watchdog to take the relay (spec 5.7): the
            # saved timers may no longer describe it. The first tick restarts them from
            # the relay as observed (BoilerGuard.adopt).
            st.relay_unseen_s = elapsed
    else:
        st.relay_unseen_s = math.inf
    _load_health(st, data.get("health"), now, elapsed)
    _load_ledger(st, data.get("accounting"), now, elapsed)
    _load_savings(st, data.get("savings"), elapsed, problems)
    return st, problems


def _int(v: Any) -> int:
    return v if isinstance(v, int) and not isinstance(v, bool) and v >= 0 else 0


def _load_provenance(raw: Any, est: RoomEstimator, name: str, problems: list[str]) -> Provenance:
    """A room's saved provenance. Unreadable: its updates count as unknown, as from a
    save before provenance. A migration's `discount` is applied here, once: it is never
    saved again."""
    prov = Provenance.from_dict(raw)
    if prov is None:
        problems.append(f"{name}: saved learning record unreadable, counted as unknown")
        prov = Provenance(learner=1, updates={UNKNOWN: est.samples} if est.samples else {})
    discount = raw.get("discount") if isinstance(raw, dict) else None
    if isinstance(discount, float) and 0 < discount <= 1:
        est.discount(discount)
    return prov


def saved_version(data: Any) -> int | None:
    """The format version of saved engine data, or None when it has none we can use."""
    if not isinstance(data, dict):
        return None
    v = data.get("version")
    if isinstance(v, bool) or not isinstance(v, int) or v < 1:
        return None
    return v


def readable(data: Any) -> bool:
    """Saved engine data this version can load, migrating it if older."""
    v = saved_version(data)
    return v is not None and v <= VERSION


def _from_v1(data: dict[str, Any]) -> dict[str, Any]:
    """Version 1 to 2: provenance with each room's learned parts. Version 1 did not
    record how a model was learned, so its updates count as unknown, under learner
    version 1, and the model is discounted once on load (`CARRY_OVER_DISCOUNT`)."""
    out = copy.deepcopy(data)
    rooms = out.get("rooms")
    for room in rooms.values() if isinstance(rooms, dict) else ():
        if not isinstance(room, dict):
            continue
        est = room.get("est")
        samples = _int(est.get("samples")) if isinstance(est, dict) else 0
        room["learned"] = {
            "learner": 1,
            "code": None,
            "first_day": None,
            "last_day": None,
            "updates": {UNKNOWN: samples} if samples else {},
            "discount": CARRY_OVER_DISCOUNT,
        }
    out["version"] = 2
    return out


def _from_v2(data: dict[str, Any]) -> dict[str, Any]:
    """Version 2 to 3: the day's accounting gains the burner's starts for either circuit
    and unread relay time. Version 2 recorded neither, so both start at nothing."""
    out = copy.deepcopy(data)
    accounting = out.get("accounting")
    if isinstance(accounting, dict):
        accounting.update(lit=[], lit_recent=[], relay_unread_s=0.0)
    out["version"] = 3
    return out


def _from_v3(data: dict[str, Any]) -> dict[str, Any]:
    """Version 3 to 4: the day's accounting gains its relights, whether the burner has lit in
    the call under way, and relay time left out during a no-heat alert. Burner starts less
    relay starts stands in for the relights, as before: a call the burner never lit in takes
    one away. The burner's next lighting is taken to be the call's first."""
    out = copy.deepcopy(data)
    accounting = out.get("accounting")
    if isinstance(accounting, dict):
        starts = accounting.get("starts")
        calls = len(starts) if isinstance(starts, list) else 0
        relights = max(0, _int(accounting.get("burner_starts")) - calls)
        accounting.update(relights=relights, call_lit=False, no_heat_s=0.0)
    out["version"] = 4
    return out


# Saved version to (a function that returns the next version's shape, what it means for
# the house). Each is tested from a fixture of what that version wrote
# (tests/core/fixtures/engine_v<N>*.json).
MIGRATIONS: dict[int, tuple[Callable[[dict[str, Any]], dict[str, Any]], str]] = {
    1: (_from_v1, "models learned before Radiate recorded how are trusted less"),
    2: (_from_v2, "learning is kept, and today's burner starts are counted from now on"),
    3: (_from_v3, "learning is kept, and today's relights so far are an estimate"),
}


def migrate(data: dict[str, Any]) -> tuple[dict[str, Any], list[str]]:
    """Readable saved engine data in the current format, and a note per migration.
    Never changes `data` itself, so the caller can keep the original."""
    version = saved_version(data)
    notes = []
    while version is not None and version < VERSION:
        step, means = MIGRATIONS[version]
        data = step(data)
        notes.append(f"saved state brought forward from format {version} to {version + 1}: {means}")
        version = saved_version(data)
    return data, notes


def _finite(v: Any, low: float | None = 0.0) -> float | None:
    if isinstance(v, bool) or not isinstance(v, (int, float)) or not math.isfinite(v):
        return None
    if low is not None and v < low:
        return None
    return float(v)


def _load_savings(st: EngineState, raw: Any, elapsed: float, problems: list[str]) -> None:
    """The savings meter. Missing (older saves) keeps an empty meter; a newer or
    unknown version, or malformed data, drops the day so far (that day then reads as
    ineligible, never as zero use) and never stops the load. Rooms no longer in the
    house are dropped. Lift decays over the downtime at the room's loss rate."""
    if raw is None:
        return
    if not isinstance(raw, dict):
        problems.append("savings: saved meter invalid, starting the day's savings afresh")
        return
    version = raw.get("version")
    while version != SAVINGS_VERSION and version in _SAVINGS_MIGRATIONS:
        raw = _SAVINGS_MIGRATIONS[version](raw)
        version = raw.get("version")
    if version != SAVINGS_VERSION:
        problems.append(f"savings: saved meter version {version!r} unknown, starting afresh")
        return
    m = SavingsMeter()
    rooms = raw.get("rooms")
    if isinstance(rooms, dict):
        for rid, r in rooms.items():
            if rid not in st.rooms or not isinstance(r, dict):
                continue
            values = {k: _finite(r.get(k, 0.0)) for k in _ROOM_DAY}
            if any(v is None for v in values.values()):
                problems.append(f"savings: {rid}: saved day invalid, dropped")
                continue
            m.rooms[rid] = RoomDay(**values)
    lift = raw.get("lift_k")
    if isinstance(lift, dict):
        for rid, v in lift.items():
            v = _finite(v)
            if rid in st.rooms and v is not None:
                m.lift_k[rid] = v * math.exp(-max(0.0, st.rooms[rid].est.b) * elapsed / 3600)
    for k in _METER:
        v = _finite(raw.get(k, 0.0))
        if v is not None:
            setattr(m, k, v)
    v = _finite(raw.get("outdoor_sum_cs", 0.0), low=None)
    if v is not None:
        m.outdoor_sum_cs = v
    st.savings = m
