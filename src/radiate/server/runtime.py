"""Server runtime: owns config, engine state and a device driver; runs the loop.

The same runtime serves all three editions (ADR-0002). Drivers translate between
devices and the core's Snapshot/Actions; the runtime never talks to devices itself.
"""

from __future__ import annotations

import asyncio
import contextlib
import logging
import time
import uuid
from collections import deque
from collections.abc import Callable
from dataclasses import dataclass, field, replace
from datetime import date, datetime, timedelta
from typing import Protocol
from zoneinfo import ZoneInfo

from radiate import __version__
from radiate.config.away import (
    AWAY_MAX_DAYS,
    EVIDENCE_OLD,
    HOME_EVIDENCE,
    NOT_HOME,
    PRESENCE_STATES,
    SAID_HOME,
    AwayStatus,
    Presence,
    Return,
    effective_away,
    everyone_away,
    evidence_seen,
    frost_allowed,
    local_iso,
    next_return,
    stale,
    status,
    tidy,
)
from radiate.config.household import (
    CompiledHousehold,
    EveryoneAway,
    Household,
    UseLevel,
    compile_household,
    household_view,
)
from radiate.config.use import (
    Baseline,
    compile_baseline,
    compile_schedule_baseline,
    room_use,
    schedule_room_use,
)
from radiate.core import (
    DAMP_FLOOR_C,
    Actions,
    EngineState,
    HouseConfig,
    Mode,
    Reason,
    Snapshot,
    decide,
)
from radiate.core.bootstrap import bootstrap, needs_bootstrap
from radiate.core.decide import preheat_supply, quiet_until, reset_learned, warm_up_s
from radiate.core.history import compact_actions, tick_data
from radiate.core.oil import Costs, Price, Switches, figures, unknown
from radiate.core.outdoor import (
    DEFAULT_OUTDOOR_C,
    DEFAULT_STALE_AFTER_S,
    OutdoorChoice,
    OutdoorReading,
    OutdoorSource,
    choose_outdoor,
    plausible,
    reading_age,
)
from radiate.core.persist import VERSION as ENGINE_VERSION
from radiate.core.persist import dump_state, first_start_state, load_state, saved_version
from radiate.core.provenance import Provenance
from radiate.core.quiet import apply_quiet, clock_text, format_window
from radiate.core.series import observed_values, tick_values
from radiate.core.suggestions import loss_confidence
from radiate.core.tank import Tank
from radiate.core.tank_last import LastGood, fault_alert
from radiate.core.types import BoilerState, DemandMode, RoomRole, RoomUse
from radiate.export import telemetry
from radiate.server import layout
from radiate.server.savings import DailyHistory, day_estimate, savings_view

LOG = logging.getLogger(__name__)
INDEX_CHUNK = 200  # ticks the raw data index reads at a time while it catches up
EXPORT_ERROR_LOG_S = 3600.0
SAVE_ERROR_LOG_S = 3600.0
TICK_ERROR_LOG_S = 3600.0  # a failing tick logs its traceback this often, per kind of error
# Ticks, or saves, that must fail in a row before an alert says so: one locked database or
# one bad reading is only logged.
FAILURES_BEFORE_ALERT = 3
# A loop with no finished tick for this long has stalled, and `health` says so. A loop
# that ticks more slowly than usual (a slow demo) gets three of its own intervals.
STALLED_AFTER_S = 300.0
LOOP_FAILED = Reason(
    "server.loop_failed",
    "Radiate's control loop keeps failing, so it might not be controlling the heating. "
    "Check the server's log",
)
SAVE_FAILED = Reason(
    "server.save_failed",
    "Radiate can't save its state, so a restart would lose today's figures and recent "
    "learning. Check the disk space and the server's log",
)
# OpenTelemetry log records made between two ticks, at most. A flood of security
# events past this is still in the security log, just not exported.
OTLP_EVENTS_MAX = 2000


class Driver(Protocol):
    """Talks to real or simulated devices."""

    name: str

    async def snapshot(
        self, mode: Mode, overrides: dict[str, float], store_boost: bool, fire: set[str]
    ) -> Snapshot: ...

    async def apply(self, actions: Actions) -> None: ...

    def clock(self) -> float: ...

    def wall_minutes(self) -> int: ...

    def telemetry(self) -> dict: ...

    # Optional: `next_change_s(room_id) -> float | None`, seconds until the room's
    # schedule next changes its setpoint. Without it, overrides last until cleared.
    # Optional: `set_household_schedules(schedules, live=...)`, the household's rooms
    # compiled again for the people at home: the valve's weeks and the weeks live
    # control follows. The driver uses them from then on.
    # Optional: `replace_household(site)`, a new household from the web UI's setup
    # (radiate.server.setup): which rooms it covers, and the house file's schedule for
    # every other room. `set_household_schedules` follows straight after.
    # Optional: `devices_view()`, the `GET /api/v1/devices` body (radiate.drivers.devices),
    # and `request_network_scan()`, which starts a network scan and returns its state or
    # raises `ScanRefused`.
    # Optional: `sensor_memory()` and `restore_sensor_memory(data)`, the room sensors'
    # last readings with when they were taken, saved with the engine state and given
    # back at start (spec 7, fail warm).
    # Optional: `meter_memory()` and `restore_meter_memory(data)`, what burner metering
    # has learned of each relay channel, saved and given back the same way (spec 5.6).
    # Optional: `history_days`, days of ticks to record in the state database. Only the
    # live driver sets it, so the demo never records.
    # Optional: `outdoor_age_s()`, the age in seconds of the outdoor reading in the last
    # snapshot, or None.


OVERRIDE_UNTIL = ("next_change", "duration", "cleared")
OVERRIDE_MAX_MIN = 7 * 24 * 60
# The manual fire flag lasts this long, and until local midnight at the latest (spec 7,
# fail warm): a forgotten flag must not leave a room unheated for days.
FIRE_FLAG_DEFAULT_S = 6 * 3600.0


@dataclass
class Override:
    """A manual setpoint for one room and when it ends (driver clock seconds)."""

    setpoint: float
    until: str  # one of OVERRIDE_UNTIL
    expires_at: float | None  # None: until cleared


@dataclass
class DecisionRecord:
    at: float
    code: str
    message: str
    room_id: str | None


# Learning notes (ADR-0007): what happened to learned state that a person should see, such
# as a model dropped, migrated or reset. Kept in the state database this long, at most
# LEARNING_NOTES_MAX of them.
LEARNING_NOTES_S = 14 * 86400.0
LEARNING_NOTES_MAX = 50
LEARNING_NOTES_KEY = "learning_notes"
# Learning reasons that become notes: reasons from `decide`, and the manual reset.
LEARNING_NOTE_CODES = ("learning.invalidated", "learning.reset")


@dataclass
class Runtime:
    cfg: HouseConfig
    driver: Driver
    house_id: str = field(default_factory=lambda: str(uuid.uuid4()))
    tick_s: float = 60.0
    state: EngineState = field(init=False)
    daily: DailyHistory = field(init=False)
    mode: Mode = Mode.AUTO
    # Demand mode chosen through the API (spec 5.3); None follows `boiler.demand_mode`.
    demand_mode: DemandMode | None = None
    overrides: dict[str, float] = field(default_factory=dict)  # setpoints the driver applies
    override_meta: dict[str, Override] = field(default_factory=dict)  # when each one ends
    fire: set[str] = field(default_factory=set)  # manual fire flags the driver applies
    fire_until: dict[str, float] = field(default_factory=dict)  # when each one ends
    fire_flag_max_s: float = FIRE_FLAG_DEFAULT_S  # house.fire_flag_hours
    store_boost_until: float = 0.0
    last_actions: Actions | None = None
    last_snapshot: Snapshot | None = None
    decisions: deque[DecisionRecord] = field(default_factory=lambda: deque(maxlen=500))
    relay_history: deque[tuple[float, bool, bool]] = field(
        default_factory=lambda: deque(maxlen=2880)
    )
    listeners: list[asyncio.Queue] = field(default_factory=list)
    exporter: object | None = None  # radiate.export.elastic.ElasticExporter
    otlp: object | None = None  # radiate.export.otlp.OtlpExporter
    store: object | None = None  # radiate.server.store.Store; None keeps state in memory
    # Engine state is saved this often. Just under a minute, so a live loop's timing never
    # skips a tick: a crash loses at most a minute of the day's accounting.
    save_every_s: float = 55.0
    wall: Callable[[], float] = field(default=lambda: time.time())  # Unix time
    recorder: object | None = None  # radiate.server.history.Recorder; set by restore()
    # Household and away (radiate.config.away). Away times are wall-clock seconds.
    household: Household | None = None
    timezone: str = "Europe/London"
    presence: dict[str, Presence] = field(default_factory=dict)
    away: frozenset[str] = frozenset()  # people who count as away, as last compiled
    everyone_away: bool = False
    # The next known return while it is within the household's return warm-up.
    returning: Return | None = None
    # The `person` entities Home Assistant last reported, [{"entity_id", "name"}], and
    # when (wall-clock seconds). Memory only: the integration reports them again at
    # start-up and every 15 minutes. None: never reported.
    ha_persons: list[dict] | None = None
    ha_persons_at: float | None = None
    setup: object | None = None  # radiate.server.setup.HouseholdSetup; None: not offered
    # radiate.server.settings.SettingsEditor, the web UI's Settings view; None: not offered
    settings_editor: object | None = None
    # Outdoor temperature source (radiate.core.outdoor, `house.outdoor_source`). The
    # Home Assistant reading is the last `POST /api/v1/outdoor`, kept in the state
    # database so a restart does not lose it; its age still counts.
    outdoor_source: OutdoorSource = OutdoorSource.ZIGBEE
    outdoor_stale_after_s: float = DEFAULT_STALE_AFTER_S
    ha_outdoor: OutdoorReading | None = None
    outdoor: OutdoorChoice | None = None  # what the core got on the last tick
    # The oil tank (radiate.core.tank): levels from `POST /api/v1/oil-tank`, saved in
    # the state database with the days and refills its burn rate is learned from.
    tank: Tank = field(default_factory=Tank)
    tank_last: LastGood | None = None  # the figures and alerts that last worked
    _tank_faults: dict[str, str] = field(default_factory=dict)  # what fails now, and how
    _tank_codes: set[str] = field(default_factory=set)  # the oil alerts last saved
    _levels_error: str | None = None  # why the daily levels last failed, logged once
    # What each oil appliance uses and costs (radiate.core.oil): when each was switched
    # (saved with the mode), and the month's days and Home Assistant's oil price.
    switches: Switches = field(default_factory=Switches)
    costs: Costs = field(default_factory=Costs)
    _settled: object = None  # what the month was last shared out with
    layout: dict | None = None  # where rooms sit, for the web UI's model (server.layout)
    # The use level of each room on a hand-written schedule that gives one, as
    # (weekdays, weekend): `SiteConfig.schedule_use`. Household rooms ignore it.
    schedule_use: dict[str, tuple[UseLevel, UseLevel]] = field(default_factory=dict)
    _compiled: dict[frozenset[str], CompiledHousehold] = field(default_factory=dict)
    _stale: frozenset[str] = frozenset()  # people whose presence has gone stale
    # Fail warm: why each person's presence is set aside now (AwayStatus.uncertain).
    _uncertain: dict[str, str] = field(default_factory=dict)
    _evidence_what: str | None = None  # the last home evidence, for messages
    _rebuild: bool = False  # the household changed: push its weeks even if away did not
    _baseline: Baseline | None = None  # the household's savings baseline, compiled once
    _return_logged: float | None = None
    _saved_at: float | None = None
    _away_log: list[Reason] = field(default_factory=list)  # for the exporter, next tick
    _alert_keys: set[tuple[str, str | None, str]] = field(default_factory=set)
    _task: asyncio.Task | None = None
    _interval_s: float = 60.0  # the running loop's
    # When the loop started and when a tick last finished controlling (`time.monotonic`).
    _loop_started_at: float | None = None
    _ticked_at: float | None = None
    _tick_failures: int = 0  # in a row
    _tick_traced: dict[type, float] = field(default_factory=dict)  # error: last traceback
    _save_failures: int = 0  # ticks in a row with a save that failed
    _save_error_at: float | None = None
    # Saves that failed, by what they save, tried again each tick until they land.
    _unsaved: dict[str, Callable[[], None]] = field(default_factory=dict)
    # Learning notes, oldest first: {"at" (Unix s), "code", "message", "room_id"}.
    learning_notes: list[dict] = field(default_factory=list)
    _index_task: asyncio.Task | None = None
    _otlp_error_at: float | None = None
    # OpenTelemetry log records from outside the tick (a mode or settings change), each
    # with its time, sent with the next tick (radiate.export.telemetry).
    _otlp_events: list[dict] = field(default_factory=list)
    # The security audit log (radiate.server.security.SecurityLog, ADR-0008), set by
    # the server. Each tick writes folded repeats and forwards `radiate users` events.
    security: object | None = None

    def __post_init__(self) -> None:
        self.state = EngineState.new(self.cfg)
        self.state.code_version = __version__
        # Closed day summaries for savings (spec 5.9), kept in the state database.
        self.daily = DailyHistory(self.store)

    # --- persistence ---------------------------------------------------------------------

    def restore(self) -> list[str]:
        """Load the house id, mode, settings and engine state from the store, if any.

        With a history (the driver's `history_days`), this also starts recording, and
        when there is no usable saved engine state it warms the learner by replaying
        the recorded history (spec 4.3).
        """
        if self.store is None:
            return []
        saved_id = self.store.get("house_id")
        if saved_id is not None and isinstance(saved_id[0], str):
            self.house_id = saved_id[0]
        else:
            self.store.put("house_id", self.house_id)
        saved_rt = self.store.get("runtime")
        wall = self.wall()
        if saved_rt is not None and isinstance(saved_rt[0], dict):
            with contextlib.suppress(ValueError):
                self.mode = Mode(saved_rt[0].get("mode", "auto"))
            saved_demand = saved_rt[0].get("demand_mode")
            if saved_demand is not None:
                with contextlib.suppress(ValueError):
                    self.demand_mode = DemandMode(saved_demand)
            self._restore_overrides(saved_rt[0].get("overrides"), wall - saved_rt[1])
            self.switches = Switches.restore(saved_rt[0].get("appliances"))
        saved_away = self.store.get("away")
        if saved_away is not None:
            self._restore_away(saved_away[0])
        # Room sensor readings with their true age (spec 7, fail warm): battery sensors
        # can't be asked, so without these rooms would wait for their next report.
        saved_sensors = self.store.get("sensors")
        restore_sensors = getattr(self.driver, "restore_sensor_memory", None)
        if saved_sensors is not None and callable(restore_sensors):
            restore_sensors(saved_sensors[0])
        saved_meters = self.store.get(METERS_KEY)
        restore_meters = getattr(self.driver, "restore_meter_memory", None)
        if saved_meters is not None and callable(restore_meters):
            restore_meters(saved_meters[0])
        saved_outdoor = self.store.get(OUTDOOR_KEY)
        if saved_outdoor is not None:
            self.ha_outdoor = _restore_outdoor(saved_outdoor[0])
        self._restore_tank()
        # The last report of Home Assistant's people, so a restart doesn't make the
        # integration look silent until it next reports (every 15 minutes).
        saved_persons = self.store.get(HA_PERSONS_KEY)
        if saved_persons is not None:
            persons = _restore_ha_persons(saved_persons[0])
            if persons is not None:
                self.ha_persons, self.ha_persons_at = persons, saved_persons[1]
        saved_layout = self.store.get("layout")
        if saved_layout is not None:
            self.layout = layout.restore(saved_layout[0], {r.id for r in self.cfg.rooms})
        self.daily = DailyHistory(self.store)
        now = self.driver.clock()
        data, elapsed = None, 0.0
        saved = self.store.get("engine")
        if saved is not None:
            data, saved_wall = saved
            elapsed = max(0.0, wall - saved_wall)
            self._keep_newer(data, saved_wall)
        self.learning_notes = _restore_notes(self.store.get(LEARNING_NOTES_KEY), wall)
        history = self._open_history()
        if history is not None and needs_bootstrap(data):
            data = self._bootstrap(history, data, wall)
        problems: list[str] = []
        if data is not None:
            self.state, problems = load_state(self.cfg, data, now, elapsed)
            self._saved_at = now
        else:
            self.state = first_start_state(self.cfg)
        self.state.code_version = __version__
        self._start_costs()
        for problem in problems:
            self._note(wall, "learning.restore", problem[:1].upper() + problem[1:], None)
        if problems:
            self._save_notes()
        if history is not None:
            from radiate.server.history import Recorder

            # The start entry records exactly how this state was built, for replay.
            self.recorder = Recorder(history, int(wall * 1000), now, wall, data, elapsed)
            self.recorder.index = self._open_index(history)
        return problems

    def _keep_newer(self, data: object, saved_wall: float) -> None:
        """Downgrade (ADR-0007): engine state saved by a newer Radiate is copied, as it
        is, to `engine.v<format>` before this version saves its own over `engine`. An
        earlier copy of the same format is never replaced."""
        version = saved_version(data)
        if version is None or version <= ENGINE_VERSION:
            return
        key = f"engine.v{version}"
        if self.store.get(key) is None:
            self.store.put(key, data, wall=saved_wall)
            LOG.warning("restore: kept the newer saved state (format %d) as %s", version, key)

    def _note(self, wall: float, code: str, message: str, room_id: str | None) -> None:
        self.learning_notes = [
            *(n for n in self.learning_notes if wall - n["at"] <= LEARNING_NOTES_S),
            {"at": wall, "code": code, "message": message, "room_id": room_id},
        ][-LEARNING_NOTES_MAX:]

    def _save_notes(self) -> None:
        if self.store is not None:
            self.store.put(LEARNING_NOTES_KEY, self.learning_notes, wall=self.wall())

    def _open_history(self):
        days = getattr(self.driver, "history_days", None)
        if self.store is None or not isinstance(days, (int, float)) or days <= 0:
            return None
        from radiate.server.history import History

        try:
            return History(self.store, float(days))
        except Exception as err:  # history is a convenience: never stop the server
            LOG.warning("history: cannot open: %s", err)
            return None

    def _open_index(self, history):
        """The raw data index of the history (radiate.server.data), or None."""
        from radiate.server.data import SeriesIndex

        try:
            return SeriesIndex(self.store, history)
        except Exception as err:  # raw data is a convenience: never stop the server
            LOG.warning("raw data: cannot open the index: %s", err)
            return None

    def _bootstrap(self, history, data: object, wall: float) -> object:
        try:
            merged, ticks = bootstrap(self.cfg, history.recent(wall), data)
        except Exception as err:
            LOG.warning("bootstrap: skipped: %s", err)
            return data
        if merged is None:
            return data
        LOG.info("bootstrap: learned room models from %d recorded ticks", ticks)
        return merged

    def save(self) -> None:
        if self.store is None:
            return
        now = self.driver.clock()
        # Stamped with the runtime's wall clock, which `restore` measures downtime by.
        self.store.put("engine", dump_state(self.state, now), wall=self.wall())
        self._save_runtime(now)
        memory = getattr(self.driver, "sensor_memory", None)
        if callable(memory):
            self.store.put("sensors", memory())
        meters = getattr(self.driver, "meter_memory", None)
        if callable(meters):
            self.store.put(METERS_KEY, meters())
        self._saved_at = now

    def _keep(self, what: str, write: Callable[[], None]) -> None:
        """Save during a tick. A save that fails (a locked database, a full disk) must not
        stop the tick: it is logged and tried again on the next one."""
        try:
            write()
        except Exception as err:
            self._unsaved[what] = write
            t = time.monotonic()
            if self._save_error_at is None or t - self._save_error_at >= SAVE_ERROR_LOG_S:
                self._save_error_at = t
                LOG.warning("could not save the %s, trying again each minute: %r", what, err)
        else:
            self._unsaved.pop(what, None)

    def _retry_saves(self) -> None:
        """Once a tick: the saves that failed before, and how many ticks that has lasted."""
        for what, write in list(self._unsaved.items()):
            self._keep(what, write)
        self._save_failures = self._save_failures + 1 if self._unsaved else 0
        if not self._unsaved and self._save_error_at is not None:
            self._save_error_at = None
            LOG.info("saving again")

    def _save_runtime(self, now: float) -> None:
        if self.store is None:
            return
        overrides = {}
        for rid, sp in self.overrides.items():
            meta = self.override_meta.get(rid)
            left = None if meta is None or meta.expires_at is None else meta.expires_at - now
            # Stored as time left, like engine timers: the clock restarts with the process.
            overrides[rid] = {
                "setpoint": sp,
                "until": meta.until if meta else "cleared",
                "remaining_s": left,
            }
        self.store.put(
            "runtime",
            {
                "mode": self.mode.value,
                "overrides": overrides,
                "demand_mode": self.demand_mode.value if self.demand_mode else None,
                "appliances": self.switches.dump(),
            },
            wall=self.wall(),
        )

    # --- layout --------------------------------------------------------------------------

    def set_layout(self, body: object) -> dict:
        """Replace the house layout (radiate.server.layout); saved straight away.

        Raises layout.LayoutError when the body is not a valid layout.
        """
        self.layout = layout.validate(body, {r.id for r in self.cfg.rooms})
        if self.store is not None:
            self.store.put("layout", self.layout)
        return {"layout": self.layout}

    # --- outdoor temperature -------------------------------------------------------------

    def report_outdoor(
        self, temperature_c: float | None, measured_at: float | None, source: str | None
    ) -> None:
        """An outdoor temperature from Home Assistant, or None to forget it.

        `measured_at` is wall-clock seconds, or None for now; a time in the future counts
        as now. Raises ValueError for an implausible temperature.
        """
        if temperature_c is None:
            self.ha_outdoor = None
            if self.store is not None:
                self.store.put(OUTDOOR_KEY, None)
            return
        if not plausible(temperature_c):
            raise ValueError("implausible outdoor temperature")
        now = self.wall()
        at = now if measured_at is None else min(measured_at, now)
        self.ha_outdoor = OutdoorReading(float(temperature_c), at, source)
        if self.store is not None:
            self.store.put(
                OUTDOOR_KEY,
                {"temperature_c": float(temperature_c), "measured_at": at, "source": source},
            )

    # --- oil tank ------------------------------------------------------------------------

    def report_oil_tank(
        self, litres: float | None, measured_at: float | None, source: str | None
    ) -> bool:
        """A tank level in litres from Home Assistant, or None to forget the entity.

        `measured_at` is wall-clock seconds, or None for now. Returns whether the
        reading was taken (radiate.core.tank ignores one no newer than the last).
        """
        now = self.wall()
        self._follow_tank()
        if litres is None:
            self.tank.forget()
            self.tank_last = None
            self._tank_faults.clear()
            self._save_tank()
            return True
        try:
            taken = self.tank.report(
                float(litres),
                now if measured_at is None else measured_at,
                now,
                source,
                self.cfg.tank,
            )
        except Exception as err:
            self._tank_failed("reading", err)
            return False
        if taken:
            self._tank_worked("reading")
            self._save_tank()
        return taken

    def _save_tank(self) -> None:
        if self.store is None:
            return
        try:
            tank = self.tank.dump()
        except Exception as err:  # what was saved before is better
            self._tank_failed("figures", err)
            return
        last = self.tank_last
        self.store.put(
            TANK_LAST_KEY,
            {
                "last": last.dump() if last else None,
                "day_fault": self._tank_faults.get("day"),
                "saved_fault": self._tank_faults.get("saved"),
            },
            wall=self.wall(),
        )
        self.store.put(TANK_KEY, tank, wall=self.wall())

    def _restore_tank(self) -> None:
        kept = self.store.get(TANK_LAST_KEY)
        if kept is not None and isinstance(kept[0], dict):
            self.tank_last = LastGood.restore(kept[0].get("last"))
            for what in ("day", "saved"):
                if kept[0].get(f"{what}_fault"):
                    self._tank_faults[what] = str(kept[0][f"{what}_fault"])
        if not self.store.has(TANK_KEY):
            return
        saved = self.store.get(TANK_KEY)
        data = saved[0] if saved is not None else None
        self.tank = Tank.restore(data)
        used = not isinstance(data, dict) or data.get("first_at") is not None
        if used and self.tank.first_at is None:
            if self.tank_last is not None:
                self.tank = Tank.restore(self.tank_last.tank)
            if self.tank.first_at is None:
                # Nothing is left to say that the oil is low: told until there is a rate.
                self._tank_faults["saved"] = "unreadable"
            LOG.error(
                "oil tank: the saved state can't be read, starting from %s",
                "the last that worked" if self.tank.first_at is not None else "nothing",
            )

    def oil_tank_view(self) -> dict:
        """The tank for `state`: level, measured use, days left, shares and refills. When
        it can't be worked out, the last that was, marked stale: nothing about the tank may
        stop a tick. `fault` is true while `oil.fault` is up."""
        view = None
        self._follow_tank()
        if "figures" not in self._tank_faults:
            try:
                view = self._tank_view(self.tank, self.state.ledger.history)
            except Exception as err:
                self._tank_failed("figures", err)
        if view is None:
            view = self._from_last_good(lambda last: last.view_at(self.wall()))
        if view is None:
            view = self._tank_view(Tank(), [])
        view["fault"] = bool(self._tank_faults)
        view["stale"] = view["stale"] or "reading" in self._tank_faults
        return view

    def oil_tank_levels(self, days: int) -> list[dict]:
        """The tank's level on each of the last `days` days, for the Oil view's chart.
        Empty while the tank's figures can't be worked out. Reading it raises no alert."""
        if "figures" in self._tank_faults:
            return []
        try:
            levels = self.tank.levels(self._today()[0], days)
        except Exception as err:
            if repr(err) != self._levels_error:
                LOG.error("oil tank: could not read the daily levels", exc_info=err)
            self._levels_error = repr(err)
            return []
        self._levels_error = None
        return levels

    def _tank_lph(self) -> float | None:
        """The burner's litres an hour: the nozzle rating, or the rate learned from the tank."""
        if self.cfg.boiler.nozzle_lph or self.tank_last is None:
            return self.cfg.boiler.nozzle_lph
        rate = self.tank_last.view["burn_rate"]
        return rate["litres_per_hour"] if rate["status"] == "learned" else None

    def _follow_tank(self) -> None:
        """Tell the tank what burns oil now. Never stops the tick."""
        try:
            self.switches.keep({a.id for a in self.cfg.tank.appliances})
            weight = self.switches.weight(self.cfg.tank)
            self.tank.follow(weight, self._tank_lph(), self.wall())
        except Exception as err:
            self._tank_failed("switches", err)
        else:
            self._tank_worked("switches")

    def _tank_view(self, tank: Tank, history: list[dict]) -> dict:
        return tank.view(
            self.wall(),
            history,
            self.cfg.boiler.nozzle_lph,
            lambda t: local_iso(t, self.timezone),
            self.cfg.tank,
        )

    def _tank_alerts(self) -> list[Reason]:
        """Oil running low, a sudden drop, a fall the boiler doesn't explain, no readings,
        or a fault in the figures. Never stops the tick."""
        self._follow_tank()
        if self.tank.first_at is None and self.tank_last is None:  # no tank sensor
            self._work_out_costs(None)
            return [fault_alert(None, self._tank_faults)] if self._tank_faults else []
        now = self.wall()
        try:
            view = self._tank_view(self.tank, self.state.ledger.history)
            if view["measured_use"]["litres_per_day"] is not None:
                self._tank_worked("saved")
            alerts = self.tank.alerts(view, now)
            good = LastGood(now, view, list(alerts), self.tank.dump())
        except Exception as err:
            self._tank_failed("figures", err)
            alerts = self._from_last_good(lambda last: last.alerts_at(now)) or []
        else:
            self._tank_worked("figures")
            self.tank_last = good if self.tank.level is not None else None
            self._work_out_costs(view)
        told = self.tank_last is not None or self.tank.readings
        if self._tank_faults and (
            told or not {"saved", *COST_FAULTS}.isdisjoint(self._tank_faults)
        ):
            faults = set(self._tank_faults)
            fault = self._from_last_good(lambda last: fault_alert(last, faults))
            alerts = [fault or fault_alert(None, faults), *alerts]
        codes = {a.code for a in alerts}
        if codes != self._tank_codes:  # so a restart has the alerts that are up
            self._tank_codes = codes
            self._keep("oil tank", self._save_tank)
        return alerts

    def _from_last_good[T](self, read: Callable[[LastGood], T]) -> T | None:
        """Something from the figures that last worked. If they fail as well they are
        dropped, as nothing about the tank may stop a tick."""
        if self.tank_last is None:
            return None
        try:
            return read(self.tank_last)
        except Exception as err:
            LOG.error("oil tank: the last good figures can't be used", exc_info=err)
            self.tank_last = None
            return None

    def _close_tank_day(self, summary: dict, wall: float) -> None:
        """Record a closed day's tank level. Never stops the tick."""
        try:
            self.tank.close_day(summary, wall, self.cfg.tank)
        except Exception as err:
            self._tank_failed("day", err)
        else:
            self._tank_worked("day")
        self._keep("oil tank", self._save_tank)
        try:
            label = int(summary.get("day", 0))
            start, end = self._day_bounds(label) or (wall - 86400, wall)
            view = self._tank_view(self.tank, self.state.ledger.history)
            args = (self.tank, view, self.cfg.tank)
            self.costs.close(summary, *args, self.switches, start, end, self._tank_lph())
            self._keep_costs()
        except Exception as err:
            self._tank_failed("costs_day", err)
        else:
            self._tank_worked("costs_day")

    # --- oil costs -----------------------------------------------------------------------

    def _today(self) -> tuple[int, float]:
        """The open day's label and the local midnight it began at."""
        ledger, now = self.state.ledger, self.wall()
        local = datetime.fromtimestamp(now, ZoneInfo(self.timezone))
        label = ledger.today.day if ledger.started else local.toordinal()
        bounds = self._day_bounds(label)
        if bounds is None or not bounds[0] <= now < bounds[1]:
            # The clock has jumped past the open day, as after a long power cut.
            return label, now - self.driver.wall_minutes() * 60
        return label, bounds[0]

    def _costs_key(self) -> object:
        """What the month is shared out with, besides the days themselves."""
        rise = self.tank.rise
        return self.cfg.tank, self._tank_lph(), rise and (rise.at, rise.day)

    def _keep_costs(self) -> None:
        """Save the month, and each closed day's split with its day. Both can change until
        the month ends, as the tank shows more."""
        self._settled = self._costs_key()
        splits = self.costs.splits(self.cfg.tank)
        self._keep("oil costs", self._save_costs)
        self._keep("oil costs by day", lambda: self.daily.add_oil(splits))

    def _save_costs(self) -> None:
        if self.store is not None:
            self.store.put(COSTS_KEY, self.costs.dump(), wall=self.wall())

    def _start_costs(self) -> None:
        """The saved month, or one filled from the closed days kept for savings and the
        tank's saved rate, for a house that has just been upgraded."""
        try:
            self._follow_tank()
            saved = self.store.get(COSTS_KEY) if self.store is not None else None
            ids = {a.id for a in self.cfg.tank.appliances}
            found = Costs.restore(saved[0], ids) if saved is not None else None
            if found is not None:
                self.costs = found
                return
            if saved is not None:
                LOG.error("oil costs: the saved month can't be read, filling it in again")
            self.tank.learn_draw(self.cfg.tank)
            view = self._tank_view(self.tank, self.state.ledger.history)
            args = (self.tank, view, self.cfg.tank)
            self.costs.fill(
                self.daily.days(), *args, self._today()[0], self.wall(), self._tank_lph()
            )
            if self.costs.days:
                self._keep_costs()
        except Exception as err:
            self._tank_failed("costs", err)

    def _oil_figures(self, view: dict | None) -> dict:
        """`view` is the tank's (`Tank.view`), when there is one at hand."""
        label, start = self._today()
        ledger = self.state.ledger
        if view is None:
            view = self._tank_view(self.tank, ledger.history)
        return figures(
            self.costs,
            self.tank,
            view,
            self.cfg.tank,
            self.switches,
            {**ledger.summary(self.cfg.boiler.nozzle_lph), "day": label},
            ledger.history,
            start,
            self.wall(),
            self._tank_lph(),
            lambda t: local_iso(t, self.timezone),
        )

    def _work_out_costs(self, view: dict | None) -> None:
        """Once a tick: what is on, the month when what it is shared out with has changed
        (a leak, a setting), and whether the figures can be worked out at all."""
        try:
            if self.costs.days and self._settled != self._costs_key():
                view = view or self._tank_view(self.tank, self.state.ledger.history)
                self.costs.settle(self.tank, view, self.cfg.tank, self._tank_lph())
                self._keep_costs()
            self._oil_figures(view)
        except Exception as err:
            self._tank_failed("costs", err)
        else:
            self._tank_worked("costs")

    def oil_view(self, tank: dict | None = None) -> dict:
        """`oil` in `state`: what each oil appliance uses and costs (radiate.core.oil).
        `tank` is `oil_tank_view`, the last good one while the tank can't be worked out."""
        if "costs" not in self._tank_faults:
            try:
                return self._oil_figures(tank if tank is not None else self.oil_tank_view())
            except Exception as err:
                self._tank_failed("costs", err)
        return unknown(self.cfg.tank, self.switches)

    def set_appliance(self, aid: str, on: bool) -> bool:
        """Turn an oil appliance off or on, as its owner has done. Saved straight away.
        Nothing is switched: Radiate only counts its oil from now. Returns whether that was
        news."""
        changed = self.switches.set(aid, on, self.wall())
        if changed:
            self._save_runtime(self.driver.clock())
            self._follow_tank()
            self._keep("oil tank", self._save_tank)
        return changed

    def set_oil_price(
        self, per_litre: float | None, currency: str | None, source: str | None
    ) -> None:
        """The oil price from Home Assistant, or None to go back to the configured one.
        Closed days keep the price they closed with."""
        price = None
        if per_litre is not None:
            currency = currency or self.cfg.tank.currency
            price = Price(float(per_litre), currency, "home_assistant", self.wall(), source)
            last = self.costs.price
            if price.unlikely and (last is None or last.per_litre != price.per_litre):
                LOG.warning(
                    "oil price: %g %s a litre is more than oil costs. Check that the price in "
                    "Home Assistant isn't in pence or cents",
                    price.per_litre,
                    price.currency,
                )
        self.costs.set_price(price)
        self._keep("oil costs", self._save_costs)

    def _tank_failed(self, what: str, err: Exception) -> None:
        """Note a fault in taking a `reading`, recording a `day` or working out the
        `figures` or the `costs`. It is logged once, not on every tick."""
        if repr(err) not in self._tank_faults.values():
            LOG.error("oil tank: could not work out the figures", exc_info=err)
        self._tank_faults[what] = repr(err)

    def _tank_worked(self, what: str) -> None:
        if self._tank_faults.pop(what, None) is not None:
            LOG.info("oil tank: the %s can be worked out again", what)

    def _apply_outdoor(self, snap: Snapshot) -> None:
        """Choose the outdoor temperature the core gets (radiate.core.outdoor). With the
        default `zigbee` source the driver's reading passes through unchanged."""
        age = getattr(self.driver, "outdoor_age_s", None)
        local_age = age() if callable(age) else None
        label = "zigbee" if self.driver.name == "live" else "simulated"
        self.outdoor = choose_outdoor(
            self.outdoor_source,
            snap.outdoor,
            local_age,
            self.ha_outdoor,
            self.wall(),
            self.outdoor_stale_after_s,
            label,
        )
        snap.outdoor = self.outdoor.temperature_c

    def outdoor_view(self) -> dict:
        """Where the outdoor temperature comes from, for `state` and `POST outdoor`."""
        choice = self.outdoor
        ha = self.ha_outdoor
        wall = self.wall()
        return {
            "setting": self.outdoor_source.value,
            "source": choice.source if choice else None,
            "age_s": round(choice.age_s) if choice and choice.age_s is not None else None,
            "stale": choice.stale if choice else False,
            "stale_after_min": round(self.outdoor_stale_after_s / 60),
            "home_assistant": None
            if ha is None
            else {
                "temperature_c": ha.temperature_c,
                "measured_at": local_iso(ha.measured_at, self.timezone),
                "age_s": round(reading_age(ha, wall)),
                "source": ha.source,
            },
        }

    # --- settings ------------------------------------------------------------------------

    @property
    def effective_demand_mode(self) -> DemandMode:
        return self.demand_mode or self.cfg.boiler.demand_mode

    def set_demand_mode(self, mode: DemandMode | None) -> None:
        """Choose the demand mode (spec 5.3), or None to follow the configuration file.
        Saved straight away and used from the next tick."""
        before = self.effective_demand_mode
        self.demand_mode = mode
        self._save_runtime(self.driver.clock())
        after = self.effective_demand_mode
        if after is not before:
            self.telemetry_event(telemetry.mode_record("demand", before.value, after.value))

    def set_mode(self, mode: Mode) -> None:
        """Set the heating mode (`auto`, `off` or `frost`), as the API asks."""
        before, self.mode = self.mode, mode
        if mode is not before:
            self.telemetry_event(telemetry.mode_record("heating", before.value, mode.value))

    def telemetry_event(self, record: dict) -> None:
        """Queue an OpenTelemetry log record (`radiate.export.telemetry`'s builders) made
        outside the tick; it goes with the next tick, at the time it happened."""
        if self.otlp is None or len(self._otlp_events) >= OTLP_EVENTS_MAX:
            return
        wants = getattr(self.otlp, "wants", None)
        if callable(wants) and not wants(record):
            return  # a security event with export.otlp.security: false
        self._otlp_events.append({"t": self.wall(), **record})

    def settings(self) -> dict:
        """Settings a person can see, and `demand_mode` they can change at runtime."""
        b, learning = self.cfg.boiler, self.cfg.learning
        return {
            "demand_mode": self.effective_demand_mode.value,
            "demand_mode_default": b.demand_mode.value,
            "demand_modes": [m.value for m in DemandMode],
            "comfort_limit_k": b.comfort_limit_k,
            "eco_limit_k": b.eco_limit_k,
            "learning_memory_days": learning.memory_days,
            "learn_on_trv_fallback": learning.learn_on_trv_fallback,
        }

    # --- devices ---------------------------------------------------------------------

    def devices_view(self) -> dict | None:
        """The health of every device the driver depends on, or None if it cannot say."""
        view = getattr(self.driver, "devices_view", None)
        return view() if callable(view) else None

    def scan_network(self) -> dict | None:
        """Start a network scan; None if the driver has no mesh to scan.

        Raises `radiate.drivers.devices.ScanRefused` while one runs or too soon after
        the last one.
        """
        scan = getattr(self.driver, "request_network_scan", None)
        return scan() if callable(scan) else None

    def _restore_overrides(self, data: object, elapsed_s: float) -> None:
        if not isinstance(data, dict):
            return
        now = self.driver.clock()
        rooms = {r.id for r in self.cfg.rooms}
        for rid, item in data.items():
            if rid not in rooms or not isinstance(item, dict):
                continue
            sp, until, left = item.get("setpoint"), item.get("until"), item.get("remaining_s")
            if not isinstance(sp, (int, float)) or until not in OVERRIDE_UNTIL:
                continue
            expires = None
            if isinstance(left, (int, float)):
                left -= max(0.0, elapsed_s)
                if left <= 0:
                    continue  # ended while Radiate was down
                expires = now + left
            self.overrides[rid] = float(sp)
            self.override_meta[rid] = Override(float(sp), until, expires)

    # --- setpoint overrides ----------------------------------------------------------

    def set_override(
        self, room_id: str, setpoint: float, until: str | None = None, minutes: float | None = None
    ) -> Override:
        """Hold a room at `setpoint` until its next schedule change (the default), for
        `minutes`, or until cleared. Saved straight away, so a restart keeps it."""
        now = self.driver.clock()
        if minutes is not None:
            if until not in (None, "duration"):
                raise ValueError("give either until or a duration, not both")
            until = "duration"
        until = until or "next_change"
        if until not in OVERRIDE_UNTIL:
            raise ValueError(f"until must be one of {', '.join(OVERRIDE_UNTIL)}")
        expires: float | None = None
        if until == "duration":
            if minutes is None or not 1 <= minutes <= OVERRIDE_MAX_MIN:
                raise ValueError(f"duration_min must be 1 to {OVERRIDE_MAX_MIN}")
            expires = now + minutes * 60
        elif until == "next_change":
            nxt = getattr(self.driver, "next_change_s", None)
            left = nxt(room_id) if callable(nxt) else None
            if left is None:
                until = "cleared"  # no schedule to end it
            else:
                expires = now + left
        override = Override(setpoint, until, expires)
        self.overrides[room_id] = setpoint
        self.override_meta[room_id] = override
        self._save_runtime(now)
        return override

    def clear_override(self, room_id: str) -> None:
        self.overrides.pop(room_id, None)
        self.override_meta.pop(room_id, None)
        self._save_runtime(self.driver.clock())

    def _expire_overrides(self, now: float) -> None:
        expired = [
            rid
            for rid, meta in self.override_meta.items()
            if meta.expires_at is not None and now >= meta.expires_at
        ]
        for rid in expired:
            self.overrides.pop(rid, None)
            self.override_meta.pop(rid, None)
        if expired:
            self._keep("settings", lambda: self._save_runtime(self.driver.clock()))

    def set_fire(self, room_id: str, lit: bool) -> float | None:
        """Set or clear the manual fire flag. A flag set lasts `fire_flag_max_s`, and
        ends at local midnight at the latest. Returns when it ends (driver clock), or
        None when cleared. Not saved: a restart clears it, which fails warm."""
        if not lit:
            self.fire.discard(room_id)
            self.fire_until.pop(room_id, None)
            return None
        now, wall = self.driver.clock(), self._wall()
        local = datetime.fromtimestamp(wall, ZoneInfo(self.timezone))
        midnight = datetime.combine(local.date() + timedelta(days=1), datetime.min.time())
        to_midnight = midnight.replace(tzinfo=local.tzinfo).timestamp() - wall
        self.fire.add(room_id)
        self.fire_until[room_id] = now + max(60.0, min(self.fire_flag_max_s, to_midnight))
        return self.fire_until[room_id]

    def _expire_fire(self, now: float) -> None:
        for rid, until in list(self.fire_until.items()):
            if now >= until:
                self.set_fire(rid, False)
                rc = self.cfg.room(rid)
                self._log(
                    now,
                    Reason(
                        "room.fire_switch_expired",
                        f"{rc.name}: fire flag cleared after its time ran out",
                        rid,
                    ),
                )

    def _warm_up_view(self, rs, inp) -> dict | None:
        """What optimum start allows for this room to warm from its reading now to its
        next setpoint, when that is warmer. `min` is None when the model says the room
        barely warms, so optimum start would start as soon as it can. `quiet_until_min`:
        the minute of day quiet hours end while they hold this room (spec 5.10), as
        optimum start waits for that; None otherwise."""
        nxt = inp.next_setpoint if inp else None
        if rs.temperature is None or nxt is None or inp.next_setpoint_in_s is None:
            return None
        if nxt <= rs.temperature + self.cfg.hysteresis_k:
            return None
        snap = self.last_snapshot
        out = snap.outdoor if snap and snap.outdoor is not None else DEFAULT_OUTDOOR_C
        need = warm_up_s(self.cfg, rs, rs.temperature, nxt, out)
        quiet = quiet_until(snap, inp) if snap is not None and snap.mode is Mode.AUTO else None
        return {
            "from_c": round(rs.temperature, 1),
            "to_c": nxt,
            "in_min": round(inp.next_setpoint_in_s / 60),
            "min": None if need is None else round(need / 60),
            "quiet_until_min": quiet,
        }

    def _heating_view(self, rs) -> dict:
        """The room's warming rate from its radiator, K/h at full opening: `alone`, the
        only radiator taking heat, and `with_house`, most of the house heating at once
        (as optimum start assumes). Both before any heat loss."""
        a = rs.est.a
        return {
            "alone": round(a * preheat_supply(self.cfg, 1.0), 2),
            "with_house": round(a * preheat_supply(self.cfg), 2),
        }

    def fire_expires_in_min(self, room_id: str, now: float) -> int | None:
        until = self.fire_until.get(room_id)
        return None if until is None else max(0, round((until - now) / 60))

    def override_view(self, room_id: str, now: float) -> dict | None:
        if room_id not in self.overrides:
            return None
        meta = self.override_meta.get(room_id)
        expires = meta.expires_at if meta else None
        return {
            "setpoint": self.overrides[room_id],
            "until": meta.until if meta else "cleared",
            "expires_in_min": None if expires is None else max(0, round((expires - now) / 60)),
        }

    # --- away ----------------------------------------------------------------------------

    def _wall(self) -> float:
        return self.wall()

    @property
    def people(self) -> tuple[str, ...]:
        return tuple(p.id for p in self.household.people) if self.household else ()

    def _frost_hold(self) -> bool:
        """Everyone away holds the house at frost: the household says so, mode is auto,
        and everyone said they are away with an away until. Presence alone never holds
        frost (fail warm, ADR-0005): then every household room is at its unused
        temperature, as with `everyone_away: unused`."""
        return (
            self.mode is Mode.AUTO
            and self.everyone_away
            and self.household is not None
            and self.household.away.everyone_away is EveryoneAway.FROST
            and frost_allowed(self.people, self.presence, self._wall(), self._lead_s())
        )

    def frost_held(self) -> bool:
        """Everyone away is holding the house at frost protection right now."""
        return self._frost_hold() and self.returning is None

    def effective_mode(self) -> Mode:
        """The mode the core runs in: frost while everyone is away, if the mode is auto.

        The user's chosen mode is never changed, so `off` and `frost` still win, and
        auto comes back by itself when someone is home. Within the return warm-up
        before someone is due back the core runs in auto, with every room still held
        at frost until the return, so optimum start can warm the house for it.
        """
        if self._frost_hold() and self.returning is None:
            return Mode.FROST
        return self.mode

    # Settings, in the units the away functions take.

    def _delay_s(self) -> float:
        return self.household.away.presence_delay_min * 60.0 if self.household else 0.0

    def _lead_s(self) -> float:
        return self.household.return_lead_min() * 60.0 if self.household else 0.0

    def _stale_s(self) -> float | None:
        if self.household is None:
            return None
        return self.household.away.presence_stale_after_min * 60.0 or None

    def _max_age_s(self) -> float | None:
        if self.household is None:
            return None
        return self.household.away.presence_evidence_max_age_min * 60.0

    def _weak_delay_s(self) -> float | None:
        if self.household is None:
            return None
        return self.household.away.presence_weak_source_delay_min * 60.0

    def _status(self, p: Presence, now: float) -> AwayStatus:
        return status(
            p,
            now,
            self._delay_s(),
            self._lead_s(),
            self._stale_s(),
            self._max_age_s(),
            self._weak_delay_s(),
        )

    def _compile(self, away: frozenset[str]) -> CompiledHousehold:
        if away not in self._compiled:
            self._compiled[away] = compile_household(self.household, away=away)
        return self._compiled[away]

    def _person(self, person_id: str) -> Presence:
        if person_id not in self.people:
            raise KeyError(person_id)
        return self.presence.get(person_id, Presence())

    def _put_presence(self, person_id: str, p: Presence) -> None:
        if p.empty:
            self.presence.pop(person_id, None)
        else:
            self.presence[person_id] = p
        self._save_away()
        self._update_away()

    def set_away(self, person_id: str, until: float) -> None:
        """Count a person as away until `until` (wall-clock seconds). Saved at once."""
        p = self._person(person_id)
        now = self._wall()
        if until <= now:
            raise ValueError("until must be in the future")
        if until > now + AWAY_MAX_DAYS * 86400:
            raise ValueError(f"until must be within {AWAY_MAX_DAYS} days")
        self._put_presence(person_id, replace(p, away_until=until, set_at=now))

    def clear_away(self, person_id: str) -> None:
        p = self._person(person_id)
        self._put_presence(person_id, replace(p, away_until=None, set_at=None))

    def report_presence(
        self,
        person_id: str,
        state: str | None,
        since: float | None,
        evidence_at: float | None = None,
        source_type: str | None = None,
        battery: float | None = None,
    ) -> None:
        """Home Assistant presence: `home`, `not_home`, or None to forget it.

        `since` is when the state last changed, never later than now. Without it, a
        repeat of the current state keeps its time and a new state starts now.
        `evidence_at` is the newest report from the person's trackers themselves (fail
        warm), `source_type` their kind and `battery` the phone's charge in per cent.
        `evidence_at` and `source_type` are optional and kept from the last report that
        gave them; `battery` is what this report says, so one without it clears it.
        `evidence_at` is never later than now. Forgetting the presence also forgets an
        "I'm home", so a person no longer mapped is pruned.
        """
        p = self._person(person_id)
        if state is None:
            gone = replace(
                p,
                state=None,
                since=None,
                reported_at=None,
                evidence_at=None,
                source_type=None,
                battery=None,
                home_evidence_at=None,
                home_at=None,
            )
            self._put_presence(person_id, gone)
            return
        if state not in PRESENCE_STATES:
            raise ValueError("state must be home or not_home")
        now = self._wall()
        if since is None:
            since = p.since if state == p.state and p.since is not None else now
        # Every report, a repeat included, refreshes the presence (the heartbeat).
        fresh = replace(p, state=state, since=min(since, now), reported_at=now)
        if evidence_at is not None:
            fresh = replace(fresh, evidence_at=min(evidence_at, now))
        if source_type is not None:
            fresh = replace(fresh, source_type=source_type)
        # Not kept: an old low battery would hold a person home for the weak source delay.
        fresh = replace(fresh, battery=battery)
        self._put_presence(person_id, fresh)

    def say_home(self, person_id: str) -> None:
        """The person says they are home ("I'm home"). Their away until ends, and a
        `not_home` that began before now counts as home until their presence changes
        again; a heartbeat repeating the same state doesn't undo it. Saved at once."""
        p = self._person(person_id)
        now = self._wall()
        self._put_presence(person_id, replace(p, away_until=None, set_at=None, home_at=now))
        reason = Reason("away.home", "Someone said they are home: their rooms follow routine")
        self._log(self.driver.clock(), reason)
        self._away_log.append(reason)

    def note_home_evidence(self, what: str) -> None:
        """Someone is in (`what`: override, store boost, fire switch, shower): set aside
        every presence-based away until that person's presence changes again.

        Only people whose `not_home` isn't already set aside are touched, so a run of
        overrides doesn't save the presence every time.
        """
        if self.household is None:
            return
        now = self._wall()
        changed = False
        for pid, p in list(self.presence.items()):
            if p.state != NOT_HOME or p.since is None:
                continue
            if p.home_evidence_at is not None and p.home_evidence_at >= p.since:
                continue
            self.presence[pid] = replace(p, home_evidence_at=now)
            changed = True
        if changed:
            self._evidence_what = what
            self._keep("away state", self._save_away)
            self._update_away()

    def report_ha_persons(self, persons: list[dict]) -> None:
        """The `person` entities Home Assistant has, for the setup wizard to offer.

        Each is `{"entity_id": "person.sam", "name": "Sam"}`. Only kept to show; linking
        a person is the household's `ha_person`, and presence still comes per person.
        The report is saved, stamped with when it came, so the web UI can still say when
        the integration last reported after a restart.
        """
        self.ha_persons = sorted(persons, key=lambda p: (p["name"].casefold(), p["entity_id"]))
        self.ha_persons_at = self._wall()
        if self.store is not None:
            self.store.put(HA_PERSONS_KEY, self.ha_persons, wall=self.ha_persons_at)

    def ha_persons_view(self) -> dict | None:
        """The last report of Home Assistant's `person` entities, or None without one."""
        if self.ha_persons is None or self.ha_persons_at is None:
            return None
        return {
            "persons": [dict(p) for p in self.ha_persons],
            "reported_at": local_iso(self.ha_persons_at, self.timezone),
        }

    def set_household(self, household: Household | None) -> None:
        """Use a new household from now on, as saved from the web UI's setup.

        Compiles it for the people away now and hands the weeks to the driver, exactly
        as a change of who is away does. Away and presence of people no longer in the
        household are forgotten; everyone else keeps theirs.
        """
        self.household = household
        self._compiled.clear()
        self._baseline = None
        keep = set(self.people)
        self.presence = {pid: p for pid, p in self.presence.items() if pid in keep}
        self._stale = frozenset(pid for pid in self._stale if pid in keep)
        self._save_away()
        if household is None:
            self.away, self.everyone_away, self.returning = frozenset(), False, None
        message = (
            f"Household setup changed: schedules rebuilt for {len(household.rooms)} rooms"
            if household
            else "Household setup removed: rooms follow their schedules from the house file"
        )
        reason = Reason("household.setup", message)
        self._log(self.driver.clock(), reason)
        self._away_log.append(reason)
        self._rebuild = True
        self._update_away()

    def _update_away(self) -> None:
        """Tidy away state, then recompile the household if who is away changed."""
        if self.household is None:
            return
        now = self._wall()
        tidied = {pid: tidy(p, now) for pid, p in self.presence.items()}
        if tidied != self.presence:
            self.presence = {pid: p for pid, p in tidied.items() if not p.empty}
            self._keep("away state", self._save_away)
        delay_s, lead_s, stale_s = self._delay_s(), self._lead_s(), self._stale_s()
        away = effective_away(
            self.people,
            self.presence,
            now,
            delay_s,
            lead_s,
            stale_s,
            self._max_age_s(),
            self._weak_delay_s(),
        )
        reasons: list[Reason] = []
        uncertain = {
            pid: why
            for pid, p in self.presence.items()
            if (why := self._status(p, now).uncertain) is not None
        }
        reasons.extend(self._uncertain_reasons(uncertain))
        self._uncertain = uncertain
        gone_stale = frozenset(
            pid for pid, p in self.presence.items() if p.state and stale(p, now, stale_s)
        )
        if gone_stale - self._stale:
            minutes = self.household.away.presence_stale_after_min
            # Counts only: names are shown in the UI, never logged or exported.
            message = (
                f"Presence for {len(gone_stale - self._stale)} of {len(self.people)} people "
                f"not reported for {minutes} min: treated as unknown, not away"
            )
            reasons.append(Reason("away.presence_stale", message))
        self._stale = gone_stale
        if away != self.away or self._rebuild:
            changed = away != self.away
            self.away = away
            self._rebuild = False
            compiled = self._compile(away)
            setter = getattr(self.driver, "set_household_schedules", None)
            if callable(setter):
                setter(compiled.schedules, live=compiled.live)
            if changed:
                # Counts only: names are shown in the UI, never logged or exported.
                reasons.append(
                    Reason(
                        "away.schedules",
                        f"Schedules rebuilt: {len(away)} of {len(self.people)} people away",
                    )
                )
        everyone = everyone_away(self.people, away)
        if everyone != self.everyone_away:
            self.everyone_away = everyone
            if not everyone:
                message = "Someone is home or due back: rooms follow their schedules"
                reasons.append(Reason("away.ended", message))
            elif self.mode is Mode.AUTO and self._frost_hold():
                message = (
                    "Everyone is away: rooms held at frost protection until someone is "
                    "home or due back"
                )
                reasons.append(Reason("away.everyone", message))
            elif self.mode is Mode.AUTO:
                message = (
                    "Everyone is away: rooms kept at their unused temperature until "
                    "someone is home or due back"
                )
                if self.household.away.everyone_away is EveryoneAway.FROST:
                    message += " (frost protection only when everyone has set an away until)"
                reasons.append(Reason("away.everyone", message))
            else:
                message = f"Everyone is away; the heating mode stays {self.mode.value}"
                reasons.append(Reason("away.everyone", message))
        ret = next_return(self.people, self.presence, now, lead_s) if away else None
        warmup_s = self.household.away.return_warmup_min * 60.0
        self.returning = ret if ret is not None and ret.at - now <= warmup_s else None
        if self.returning is not None and self._return_logged != self.returning.at:
            self._return_logged = self.returning.at
            due = local_iso(self.returning.at, self.timezone)[11:16]
            message = f"Someone is due back at {due}: rooms may start warming up for it"
            if self._frost_hold():
                message = f"Everyone is away and someone is due back at {due}: rooms held at "
                message += "frost protection until then, warming up in time for it"
            reasons.append(Reason("away.return", message))
        clock = self.driver.clock()
        for r in reasons:
            self._log(clock, r)
        self._away_log.extend(reasons)

    def _uncertain_reasons(self, uncertain: dict[str, str]) -> list[Reason]:
        """A reason when someone's presence is newly set aside. Counts only: names are
        shown in the UI, never logged or exported."""
        out: list[Reason] = []
        total = len(self.people)
        for why in (EVIDENCE_OLD, HOME_EVIDENCE):
            new = {pid for pid, w in uncertain.items() if w == why} - {
                pid for pid, w in self._uncertain.items() if w == why
            }
            if not new:
                continue
            if why == EVIDENCE_OLD:
                minutes = self.household.away.presence_evidence_max_age_min
                message = (
                    f"Presence for {len(new)} of {total} people says not home, but their "
                    f"trackers haven't reported for over {minutes} min: counted as home"
                )
                out.append(Reason("away.presence_uncertain", message))
            else:
                what = (self._evidence_what or "activity").replace("_", " ")
                message = (
                    f"Someone is in ({what}): {len(new)} of {total} people away by "
                    "presence counted as home until their presence changes"
                )
                out.append(Reason("away.home_evidence", message))
        return out

    def _save_away(self) -> None:
        if self.store is None:
            return
        people = {
            pid: {
                "away_until": p.away_until,
                "set_at": p.set_at,
                "state": p.state,
                "since": p.since,
                "reported_at": p.reported_at,
                "evidence_at": p.evidence_at,
                "source_type": p.source_type,
                "battery": p.battery,
                "home_evidence_at": p.home_evidence_at,
                "home_at": p.home_at,
            }
            for pid, p in self.presence.items()
        }
        self.store.put("away", {"people": people})

    def _restore_away(self, data: object) -> None:
        people = data.get("people") if isinstance(data, dict) else None
        if not isinstance(people, dict):
            return

        def num(value: object) -> float | None:
            if isinstance(value, bool) or not isinstance(value, (int, float)):
                return None
            return float(value)

        for pid, item in people.items():
            if pid not in self.people or not isinstance(item, dict):
                continue
            until, set_at = num(item.get("away_until")), num(item.get("set_at"))
            state, since = item.get("state"), num(item.get("since"))
            manual = until is not None and set_at is not None
            seen = state in PRESENCE_STATES and since is not None
            source = item.get("source_type")
            p = Presence(
                away_until=until if manual else None,
                set_at=set_at if manual else None,
                state=state if seen else None,
                since=since if seen else None,
                reported_at=num(item.get("reported_at")) if seen else None,
                evidence_at=num(item.get("evidence_at")) if seen else None,
                source_type=source if seen and isinstance(source, str) else None,
                battery=num(item.get("battery")) if seen else None,
                home_evidence_at=num(item.get("home_evidence_at")) if seen else None,
                home_at=num(item.get("home_at")),
            )
            if not p.empty:
                self.presence[pid] = p

    def person_view(self, person_id: str, now: float | None = None) -> dict:
        now = self._wall() if now is None else now
        p = self.presence.get(person_id, Presence())
        st = self._status(p, now)
        person = next((x for x in self.household.people if x.id == person_id), None)
        name = person.name if person and person.name else person_id.replace("_", " ").capitalize()
        return {
            "id": person_id,
            "name": name,
            "away": st.away,  # counts as away now
            "reason": st.reason,  # "away_until" or "presence" when away
            "until": None if p.away_until is None else local_iso(p.away_until, self.timezone),
            "presence": None
            if p.state is None or p.since is None
            else {
                "state": p.state,
                "since": local_iso(p.since, self.timezone),
                # Not reported for the stale limit: treated as unknown, not away.
                "stale": stale(p, now, self._stale_s()),
                # Fail warm. The trackers' newest report, their kind and the phone's
                # battery, as the integration sent them, or None.
                "evidence_at": None
                if p.evidence_at is None
                else local_iso(p.evidence_at, self.timezone),
                "source_type": p.source_type,
                "battery": p.battery,
                # Why a not home counts as home: "evidence_old", "said_home" or
                # "home_evidence", and the same in words for the UI. None otherwise.
                "uncertain": st.uncertain,
                "why": self._why(p, st, now),
            },
            # When they last said they are home ("I'm home"), or None.
            "home_at": None if p.home_at is None else local_iso(p.home_at, self.timezone),
        }

    def _why(self, p: Presence, st: AwayStatus, now: float) -> str | None:
        def at(wall: float) -> str:
            text = local_iso(wall, self.timezone)
            same_day = text[:10] == local_iso(now, self.timezone)[:10]
            return text[11:16] if same_day else f"{text[:10]} {text[11:16]}"

        if st.uncertain == EVIDENCE_OLD:
            seen = evidence_seen(p)
            when = f"since {at(seen)}" if seen is not None else "lately"
            return f"No report from their phone or tracker {when}, so counted as home."
        if st.uncertain == SAID_HOME and p.home_at is not None:
            return f"Said they were home at {at(p.home_at)}, so counted as home."
        if st.uncertain == HOME_EVIDENCE and p.home_evidence_at is not None:
            what = (self._evidence_what or "activity").replace("_", " ")
            return (
                f"Someone was in at {at(p.home_evidence_at)} ({what}), so counted as home "
                "until Home Assistant sees them come or go."
            )
        return None

    def away_view(self) -> dict:
        """People and their away state. Names are for the UI: never logged or exported."""
        if self.household is None:
            # Nobody to show, so no time zone lookups (the browser demo has no household).
            return {
                "everyone": False,
                "frost": False,
                "presence_delay_min": None,
                "return": None,
                "today": None,
                "people": [],
            }
        now = self._wall()
        ret = self.returning
        return {
            "everyone": self.everyone_away,
            # Everyone away is holding the house at frost protection right now.
            "frost": self.frost_held(),
            "presence_delay_min": self.household.away.presence_delay_min,
            # The next known return, while rooms may warm up for it.
            "return": None if ret is None else {"at": local_iso(ret.at, self.timezone)},
            "today": local_iso(now, self.timezone)[:10],
            "people": [self.person_view(pid, now) for pid in self.people],
        }

    def _apply_return(self, snap: Snapshot) -> None:
        """Make a return within the warm-up a scheduled change, for optimum start.

        At the return, each household room's setpoint becomes what its live schedule
        says with the returning people at home. The core sees that as the room's next
        setpoint and starts heating as early as its learned heating rate and arrival lag
        need, up to the return warm-up. While everyone away holds frost, every room is
        held at the frost threshold until then, so nothing heats early unless optimum
        start says it must. The boiler guards and frost protection apply as always.
        """
        ret = self.returning
        if ret is None or self.household is None or snap.mode is not Mode.AUTO:
            return
        in_s = ret.at - self._wall()
        if in_s <= 0:
            return
        live = self._compile(self.away - ret.people).live
        local = datetime.fromtimestamp(ret.at, ZoneInfo(self.timezone))
        weekday, minute = local.weekday(), local.hour * 60 + local.minute
        hold = self._frost_hold()
        horizon_s = self.household.away.return_warmup_min * 60.0
        for rc in self.cfg.rooms:
            inp = snap.rooms.get(rc.id)
            if not rc.controllable or inp is None:
                continue
            week = live.get(rc.id)
            if week is not None:
                due = week.setpoint_at(weekday, minute)
            elif inp.next_setpoint_in_s is not None and inp.next_setpoint_in_s <= in_s:
                due = inp.next_setpoint  # a hand-written schedule: what it says then
            else:
                due = inp.setpoint
            if hold and rc.id in self.overrides:
                continue  # an override wins over the hold
            if hold:
                inp.setpoint = self.cfg.boiler.frost_c
            elif week is None or rc.id in self.overrides:
                continue
            elif inp.next_setpoint_in_s is not None and inp.next_setpoint_in_s <= in_s:
                continue  # the schedule changes first: optimum start works towards that
            if due is None or due == inp.setpoint:
                continue
            inp.next_setpoint, inp.next_setpoint_in_s = due, in_s
            inp.preheat_max_s = horizon_s

    def _apply_use(self, snap: Snapshot) -> None:
        """Room use and the savings baseline for every household room, in house time.

        A hand-written room with a use level (`schedule_use`) gets room use from the
        week the driver follows for it, and a baseline from `compile_schedule_baseline`
        (the household's timer, or without one the span of the house's warm periods).
        A room with a setpoint override is IN_USE. `snap.baseline` is True when any room
        has a savings baseline (spec 5.8, 5.9).
        """
        compiled = self._compile(self.away) if self.household is not None else None
        if self.household is not None and self._baseline is None:
            self._baseline = compile_baseline(self.household)
        baseline = self._baseline if self.household is not None else None
        snap.baseline = baseline is not None and bool(baseline.rooms)
        if compiled is None and not self.schedule_use:
            return
        weekday, minute = self._weekday(), snap.minute_of_day
        weeks: dict = {}
        hand: Baseline | None = None
        if self.schedule_use:
            get = getattr(self.driver, "schedules", None)
            named_weeks = dict(get()) if callable(get) else {}
            # Hand-written weeks have a schedule name; household rooms' have None.
            weeks = {rid: w for rid, (name, w) in named_weeks.items() if name is not None}
            hand = compile_schedule_baseline(weeks, self.schedule_use, self.household)
            snap.baseline = snap.baseline or bool(hand.rooms)
        for rc in self.cfg.rooms:
            inp = snap.rooms.get(rc.id)
            if not rc.controllable or inp is None:
                continue
            use: RoomUse | None = None
            if compiled is not None and rc.id in compiled.periods:
                use = room_use(compiled, rc.id, weekday, minute)
                if baseline is not None:
                    inp.baseline_c = baseline.setpoint_at(rc.id, weekday, minute)
            elif rc.id in self.schedule_use:
                week = weeks.get(rc.id)
                if week is not None:
                    use = schedule_room_use(week, self.schedule_use[rc.id], weekday, minute)
                if hand is not None:
                    inp.baseline_c = hand.setpoint_at(rc.id, weekday, minute)
            if use is not None and rc.id in self.overrides:
                use = RoomUse.IN_USE
            inp.use = use

    def _apply_quiet(self, snap: Snapshot) -> None:
        """Quiet hours (spec 5.10) in house time, the house's and each room's, and
        which rooms have an override.

        `snap.minute_of_day` is the driver's local wall time (`zoneinfo`, so daylight
        saving is handled), the same clock the schedules use. The core holds every room
        without an override at the damp floor while quiet hours last, including a
        return warm-up (`_apply_return`), which is a next setpoint like any other.
        """
        apply_quiet(self.cfg, snap)
        for rid in self.overrides:
            inp = snap.rooms.get(rid)
            if inp is not None:
                inp.override = True

    def quiet_view(self) -> dict:
        """`quiet` in the state: the window as set, and whether it applies now."""
        snap = self.last_snapshot
        until = snap.quiet_until_min if snap is not None else None
        return {
            "window": format_window(self.cfg.quiet_hours),
            "active": until is not None,
            "until": clock_text(until) if until is not None else None,
        }

    def _weekday(self) -> int:
        """The house's local weekday, Monday = 0, as the driver reads its schedules."""
        get = getattr(self.driver, "wall_weekday", None)
        if callable(get):
            return int(get())
        return datetime.fromtimestamp(self._wall(), ZoneInfo(self.timezone)).weekday()

    def _hold_with_overrides(self, snap: Snapshot) -> None:
        """While everyone away holds frost, a room with an override keeps it: the core
        runs in auto, with every other room held at the frost threshold."""
        for rc in self.cfg.rooms:
            inp = snap.rooms.get(rc.id)
            if rc.controllable and inp is not None and rc.id not in self.overrides:
                inp.setpoint = self.cfg.boiler.frost_c
                inp.next_setpoint, inp.next_setpoint_in_s = None, None

    def _damp_floor(self, snap: Snapshot) -> None:
        """Away inferred from presence lowers a room no further than the damp floor,
        `DAMP_FLOOR_C` (12 °C), or what the room would have without it if lower. An away until
        is the person's own choice, so it isn't floored."""
        if self.household is None or snap.mode is not Mode.AUTO or not self.away:
            return
        now = self._wall()
        inferred = frozenset(
            pid
            for pid in self.away
            if pid in self.presence and self._status(self.presence[pid], now).reason == "presence"
        )
        if not inferred:
            return
        usual = self._compile(self.away - inferred).live
        local = datetime.fromtimestamp(now, ZoneInfo(self.timezone))
        weekday, minute = local.weekday(), local.hour * 60 + local.minute
        for rc in self.cfg.rooms:
            inp, week = snap.rooms.get(rc.id), usual.get(rc.id)
            if inp is None or week is None or rc.id in self.overrides:
                continue
            floor = min(week.setpoint_at(weekday, minute), DAMP_FLOOR_C)
            if inp.setpoint is not None and inp.setpoint < floor:
                inp.setpoint = floor

    async def step(self) -> Actions:
        now = self.driver.clock()
        self._retry_saves()
        self._expire_overrides(now)
        self._expire_fire(now)
        self._update_away()
        mode = self.effective_mode()
        # Everyone away holding frost: overrides still win, so with one the core runs
        # in auto and every other room is held at frost.
        held = mode is Mode.FROST and self.mode is Mode.AUTO and bool(self.overrides)
        snap = await self.driver.snapshot(
            Mode.AUTO if held else mode, self.overrides, now < self.store_boost_until, self.fire
        )
        self._apply_outdoor(snap)
        if held:
            self._hold_with_overrides(snap)
        self._apply_return(snap)
        self._damp_floor(snap)
        self._apply_use(snap)
        self._apply_quiet(snap)
        # Always explicit, so the tick history records the mode each tick was decided in.
        snap.demand_mode = self.effective_demand_mode
        burn_start = self.state.ledger.burn_start
        actions = decide(self.cfg, snap, self.state)
        if any(r.code == "disturbance.shower" for r in actions.reasons):
            self.note_home_evidence("shower")
        recorder = self.recorder
        compact = recorder.compact(actions) if recorder is not None else None
        if compact is None and self.otlp is not None:
            compact = self._compact(actions)
        await self.driver.apply(actions)
        driver_alerts = getattr(self.driver, "alerts", None)
        extra = driver_alerts() if callable(driver_alerts) else []
        if self.outdoor is not None and self.outdoor.alert is not None:
            extra.append(self.outdoor.alert)
        if self._save_failures >= FAILURES_BEFORE_ALERT:
            extra.append(SAVE_FAILED)
        extra.extend(self._tank_alerts())
        actions.alerts.extend(extra)
        wall = self.wall()
        observed = self._observed() if compact is not None else None
        if recorder is not None:
            recorder.record(wall, snap, compact, extra, self.state, snap.now, observed)
        if self.store is not None and (
            self._saved_at is None or now - self._saved_at >= self.save_every_s
        ):
            self._keep("engine state", self.save)
        self.last_actions, self.last_snapshot = actions, snap
        self._ticked_at = time.monotonic()
        self.relay_history.append((now, actions.heating_relay, actions.store_relay))
        estimate = None
        if actions.day_summary is not None:
            summary = actions.day_summary
            self._keep("closed day", lambda: self.daily.add(summary))
            self._close_tank_day(summary, wall)
            if self.exporter is not None or self.otlp is not None:
                estimate = self._day_estimate(actions.day_summary)
        # Reasons for the exporters, each with whether it is an alert.
        exported: list[tuple[Reason, bool]] = [(r, False) for r in self._away_log]
        self._away_log.clear()
        noted = False
        for r in actions.reasons:
            if r.code.startswith(
                ("boiler.", "disturbance.", "safe_mode.", "learning.relearn", *LEARNING_NOTE_CODES)
            ):
                self._log(now, r)
                exported.append((r, False))
            if r.code in LEARNING_NOTE_CODES:
                LOG.warning("learning: %s", r.message)
                self._note(self.wall(), r.code, r.message, r.room_id)
                noted = True
        if noted:
            self._keep("learning notes", self._save_notes)
        # Alerts repeat every tick while they hold; log each one when it first appears
        # or when its message changes.
        keys = set()
        for r in actions.alerts:
            key = (r.code, r.room_id, r.message)
            keys.add(key)
            if key not in self._alert_keys:
                self._log(now, r)
                exported.append((r, True))
        holding = {(code, room) for code, room, _ in keys}
        cleared = [k for k in self._alert_keys if (k[0], k[1]) not in holding]
        self._alert_keys = keys
        logged = [(r.code, r.message, r.room_id) for r, _ in exported]
        security_tick = getattr(self.security, "tick", None)
        if callable(security_tick):
            security_tick()  # never raises
        if self.otlp is not None:
            events = self._otlp_records(exported, cleared, burn_start, snap.now)
            self._export_otlp(wall, snap, compact, observed, events)
            if actions.day_summary is not None:
                self._export_otlp_day(wall, actions.day_summary, estimate)
        if self.exporter is None and not self.listeners:
            return actions  # nobody to tell; the browser demo warms up much faster
        payload = self.describe()
        if self.exporter is not None:
            self.exporter.record(payload, logged)
            if actions.day_summary is not None:
                self.exporter.record_daily(actions.day_summary, estimate=estimate)
        self._tell(payload)
        return actions

    def _compact(self, actions: Actions) -> dict | None:
        try:
            return compact_actions(actions)
        except Exception as err:  # the export is a convenience: never stop the tick
            self._otlp_error(err)
            return None

    def _observed(self) -> dict | None:
        """Values recorded for raw data and the OpenTelemetry export beside the snapshot
        and actions: targets, calling, the burner and the people counts."""
        try:
            targets = {
                rc.id: (rs.target, rs.calling)
                for rc in self.cfg.rooms
                if (rs := self.state.rooms.get(rc.id)) is not None
            }
            tank = self.oil_tank_view()
            return observed_values(
                targets,
                self.driver.telemetry(),
                len(self.people),
                len(self.away),
                None if tank["stale"] else tank["level_litres"],
            )
        except Exception as err:
            LOG.debug("observed values skipped: %s", err)
            return None

    def _otlp_records(
        self,
        exported: list[tuple[Reason, bool]],
        cleared: list[tuple[str, str | None, str]],
        burn_start: float | None,
        now: float,
    ) -> list[dict]:
        """This tick's OpenTelemetry log records (radiate.export.telemetry): reasons and
        alerts, cleared alerts, a burn that ended, and what happened between ticks,
        security events among them. Never stops the tick."""
        events, self._otlp_events = self._otlp_events, []
        try:
            people = (len(self.people) - len(self.away), len(self.away))
            for r, alert in exported:
                events.append(
                    telemetry.reason_record(
                        r.code, r.message, r.room_id, r.values, alert=alert, people=people
                    )
                )
            for code, room, message in sorted(cleared, key=lambda k: (k[0], k[1] or "")):
                events.append(telemetry.alert_cleared_record(code, message, room))
            ledger = self.state.ledger
            if burn_start is not None and ledger.burn_start is None and ledger.relay is False:
                events.append(telemetry.burn_record(now - burn_start, not ledger.live))
        except Exception as err:
            self._otlp_error(err)
        return events

    def _day_bounds(self, label: object) -> tuple[float, float] | None:
        """The first and last second of the local day `label` (a `date.toordinal()`),
        as Unix times; None for a label that is not a date (the simulator)."""
        if not isinstance(label, int) or label < 1:
            return None
        day = date.fromordinal(label)
        if day.year < 2000:
            return None
        tz = ZoneInfo(self.timezone)
        start = datetime(day.year, day.month, day.day, tzinfo=tz)
        nxt = day + timedelta(days=1)
        end = datetime(nxt.year, nxt.month, nxt.day, tzinfo=tz)
        return start.timestamp(), end.timestamp() - 1.0

    def _day_totals(self, wall: float) -> tuple[dict[str, float], float]:
        """The day's running totals for the OpenTelemetry counters, from the ledger, and
        when they started: local midnight."""
        t = self.state.ledger.today
        totals: dict[str, float] = {
            "relay_s": round(t.relay_s, 1),
            "burner_s": round(t.burner_s, 1),
            "starts": float(len(t.starts)),
        }
        nozzle = self.cfg.boiler.nozzle_lph
        if nozzle:
            totals["litres"] = round(t.total_s / 3600 * nozzle, 3)
        if t.metered_s > 0 or t.store_firing_s > 0:
            totals["store_burner_s"] = round(t.store_firing_s, 1)
        local = datetime.fromtimestamp(wall, ZoneInfo(self.timezone))
        midnight = datetime(local.year, local.month, local.day, tzinfo=local.tzinfo)
        return totals, midnight.timestamp()

    def _export_otlp(
        self,
        wall: float,
        snap: Snapshot,
        compact: dict | None,
        observed: dict | None,
        events: list[dict],
    ) -> None:
        """Queue this tick for the OpenTelemetry export. Never stops the tick."""
        try:
            values: dict[str, float] = {}
            if compact is not None:
                acts = {**compact, "observed": observed} if observed else compact
                values = tick_values(tick_data(snap, acts))
            totals, start = self._day_totals(wall)
            self.otlp.record(wall, values, events, totals, start)
        except Exception as err:
            self._otlp_error(err)

    def _export_otlp_day(self, wall: float, summary: dict, estimate: dict | None) -> None:
        """Queue a closed day's summary and savings. Never stops the tick."""
        try:
            bounds = self._day_bounds(summary.get("day"))
            start, end = bounds if bounds is not None else (None, wall)
            self.otlp.record_day(wall, summary, estimate, start, end)
        except Exception as err:
            self._otlp_error(err)

    def _otlp_error(self, err: Exception) -> None:
        t = time.monotonic()
        if self._otlp_error_at is None or t - self._otlp_error_at >= EXPORT_ERROR_LOG_S:
            self._otlp_error_at = t
            LOG.warning("OpenTelemetry export: tick not queued: %s", err)

    def _day_estimate(self, summary: dict) -> dict | None:
        """The savings figures for the day that just closed, for the exporter. Never
        stops the tick: the export is a convenience."""
        try:
            return day_estimate(savings_view(self), summary)
        except Exception as err:
            LOG.warning("savings: no estimate for the closed day: %s", err)
            return None

    def reset_learning(self, room_ids: list[str] | None = None) -> list[str]:
        """Put rooms' learned models, arrival lags and lockshield caps back to their
        priors, log it and save. Every room with a model when `room_ids` is None.

        No device is written: the next ticks decide from the priors. A replay of the
        recorded ticks across a reset differs from then on, as the reset is not a tick.
        """
        now = self.driver.clock()
        ids = reset_learned(self.cfg, self.state, room_ids)
        for rid in ids:
            name = self.cfg.room(rid).name
            message = f"{name}: learning reset to priors"
            self._log(now, Reason("learning.reset", message, rid))
            self._note(self.wall(), "learning.reset", message, rid)
            self.telemetry_event(telemetry.reason_record("learning.reset", message, rid))
        self.save()
        self._save_notes()
        return ids

    def _log(self, now: float, r: Reason) -> None:
        self.decisions.append(DecisionRecord(now, r.code, r.message, r.room_id))

    async def run(self, interval_s: float) -> None:
        """Tick for ever. A tick that fails is logged and the next one runs as usual: the
        boiler must not lose its controller to one bad reading or a full disk."""
        while True:
            started = time.monotonic()
            try:
                await self.step()
            except Exception as err:
                self._tick_failed(err)
            else:
                if self._tick_failures >= FAILURES_BEFORE_ALERT:
                    LOG.info("control loop: working again")
                    self.telemetry_event(
                        telemetry.alert_cleared_record(LOOP_FAILED.code, LOOP_FAILED.message)
                    )
                self._tick_failures = 0
            await asyncio.sleep(max(0.0, interval_s - (time.monotonic() - started)))

    def _tick_failed(self, err: Exception) -> None:
        self._tick_failures += 1
        t = time.monotonic()
        traced = self._tick_traced.get(type(err))
        full = traced is None or t - traced >= TICK_ERROR_LOG_S
        if full:
            self._tick_traced[type(err)] = t
        LOG.error(
            "control loop: tick failed (%d in a row): %r",
            self._tick_failures,
            err,
            exc_info=err if full else None,
        )
        if self._tick_failures == FAILURES_BEFORE_ALERT:
            self._log(self.driver.clock(), LOOP_FAILED)
            self.telemetry_event(
                telemetry.reason_record(LOOP_FAILED.code, LOOP_FAILED.message, alert=True)
            )
        if self._tick_failures >= FAILURES_BEFORE_ALERT:
            # No tick reaches the listeners, so tell them here that the state is old.
            with contextlib.suppress(Exception):
                self._tell(self.describe())

    def _tell(self, payload: dict) -> None:
        for q in list(self.listeners):
            if q.full():
                with contextlib.suppress(asyncio.QueueEmpty):
                    q.get_nowait()
            q.put_nowait(payload)

    def health(self) -> dict:
        """Whether the control loop is running, for `GET /api/v1/health`. `last_tick_age_s`
        is the time since a tick last finished controlling, or None before the first. Not
        `ok` once that, or the time since the loop started, passes 5 minutes."""
        now = time.monotonic()
        age = None if self._ticked_at is None else now - self._ticked_at
        waiting = max((t for t in (self._ticked_at, self._loop_started_at) if t), default=None)
        stalled = (
            self._loop_started_at is not None
            and waiting is not None
            and now - waiting > max(STALLED_AFTER_S, 3 * self._interval_s)
        )
        return {"ok": not stalled, "last_tick_age_s": None if age is None else round(age, 1)}

    async def index_raw_data(self) -> None:
        """Keep the raw data index up to date, in small chunks so the loop never waits."""
        while True:
            index = getattr(self.recorder, "index", None)
            if index is None:
                return
            try:
                n = index.catch_up(INDEX_CHUNK)
            except Exception as err:  # raw data is a convenience: never stop the server
                LOG.warning("raw data: indexing failed: %s", err)
                await asyncio.sleep(600)
                continue
            await asyncio.sleep(0.05 if n >= INDEX_CHUNK else 30.0)

    def start(self, interval_s: float) -> None:
        loop = asyncio.get_running_loop()
        self._interval_s, self._loop_started_at = interval_s, time.monotonic()
        self._task = loop.create_task(self.run(interval_s))
        if getattr(self.recorder, "index", None) is not None:
            self._index_task = loop.create_task(self.index_raw_data())

    async def stop(self) -> None:
        for task in (self._task, self._index_task):
            if task:
                task.cancel()
                try:
                    await task
                except asyncio.CancelledError:
                    pass
                except Exception:  # it had already failed: the state must still be saved
                    LOG.exception("a background task had failed")
        self._loop_started_at = None  # stopped on purpose, not stalled
        try:
            self.save()
        except Exception:  # the rest of the shutdown must still run
            LOG.exception("could not save the state on shutdown")

    # --- views ---------------------------------------------------------------------------

    def house(self) -> dict:
        return {
            "id": self.house_id,
            "version": __version__,
            "driver": self.driver.name,
            "rooms": [
                {
                    "id": r.id,
                    "name": r.name,
                    "role": r.role.value,
                    "heat_source": r.heat_source.value if r.heat_source else None,
                    "controllable": r.controllable,
                }
                for r in self.cfg.rooms
            ],
            "boiler": {
                "min_burn_s": self.cfg.boiler.min_burn_s,
                "min_off_s": self.cfg.boiler.min_off_s,
                "max_starts_per_hour": self.cfg.boiler.max_starts_per_hour,
            },
            # What burns oil from the tank besides the boiler (`tank.appliances`).
            "appliances": [
                {"id": a.id, "name": a.name, "kind": a.kind, "room_id": a.room}
                for a in self.cfg.tank.appliances
            ],
            # The household's people, for clients that show them or map them to
            # Home Assistant `person` entities. Empty without a household. `ha_person`
            # is the `person` entity the household links them to, or None.
            "people": [
                {
                    "id": p.id,
                    "name": p.shown_name,
                    "ha_person": p.ha_person,
                }
                for p in (self.household.people if self.household else ())
            ],
            # Every household setting with its default filled in, and the allowed
            # ranges, for a setup wizard. None without a household.
            "household": household_view(self.household) if self.household else None,
        }

    def describe(self) -> dict:
        snap, acts, st = self.last_snapshot, self.last_actions, self.state
        now = self.driver.clock()
        rooms = []
        reasons_by_room: dict[str, Reason] = {}
        if acts:
            for r in acts.reasons:
                if r.room_id:
                    reasons_by_room[r.room_id] = r
        for rc in self.cfg.rooms:
            inp = snap.rooms.get(rc.id) if snap else None
            # An unheated room has no radiator and no schedule: temperature only.
            scheduled = inp if rc.role is not RoomRole.UNHEATED else None
            item = {
                "id": rc.id,
                "name": rc.name,
                "role": rc.role.value,
                "heat_source": rc.heat_source.value if rc.heat_source else None,
                "temperature": inp.temperature
                if inp and rc.role is not RoomRole.INTERNAL_SENSOR_ONLY
                else None,
                "humidity": inp.humidity if inp else None,
                "setpoint": scheduled.setpoint if scheduled else None,
                "next_setpoint": scheduled.next_setpoint if scheduled else None,
                "next_in_min": round(scheduled.next_setpoint_in_s / 60)
                if scheduled and scheduled.next_setpoint_in_s is not None
                else None,
                "override": self.override_view(rc.id, now),
                # The manual fire flag set through the API, as opposed to `fire` (detected).
                "fire_switch": rc.id in self.fire,
                "fire_switch_expires_in_min": self.fire_expires_in_min(rc.id, now),
            }
            rs = st.rooms.get(rc.id)
            if rs is not None:
                v = acts.valves.get(rc.id) if acts else None
                item.update(
                    temperature=round(rs.temperature, 2) if rs.temperature is not None else None,
                    target=rs.target,
                    opening=v.opening if v else None,
                    calling=rs.calling,
                    topup=rs.topup,
                    # Burn extension: a top-up that may keep the burner on. A top-up
                    # without it is a heat sink, opened only so the heat has somewhere to go.
                    extend=rs.extend,
                    preheating=rs.preheating,
                    # Room use this tick (spec 5.8): `in_use`, `occasional`, `setback`
                    # or null. `solo`: in eco, passed its solo threshold, so it may start
                    # and keep a burn on its own.
                    use=rs.use.value if rs.use is not None else None,
                    # Quiet hours for this room (spec 5.10): its own `window` (null:
                    # the house's only), `active` while they hold it (not with an
                    # override), and `until`, the local HH:MM the last window ends.
                    quiet={
                        "window": format_window(rc.quiet_hours),
                        "active": rs.quiet,
                        "until": clock_text(inp.quiet_until_min)
                        if rs.quiet and inp is not None and inp.quiet_until_min is not None
                        else None,
                    },
                    solo=rs.solo,
                    fire=rs.dist.fire,
                    learning=rs.learning_gate,
                    model={
                        "a": round(rs.est.a, 3),
                        "b": round(rs.est.b, 4),
                        "d": round(rs.est.d, 3),
                        "confidence": round(rs.est.confidence, 2),
                        "samples": rs.est.samples,
                        "arrival_lag_min": round(rs.arrival_lag_s / 60, 1),
                        "lockshield": rs.lockshield,
                        # For explaining the model in words. `loss_confidence`: as
                        # `confidence`, for the loss rate `b`. `lag_measured`: arrivals the
                        # lag is the median of (0: the 8 min default). `lockshield_learned`:
                        # false while the cap is the 60 % default. `relearns`: changes
                        # detected since priors. `heating_kph`: the radiator's warming
                        # rate, alone and with most of the house heating. `warm_up`: what
                        # optimum start allows to warm to the next setpoint, if warmer.
                        "loss_confidence": round(loss_confidence(rs.est), 2),
                        "lag_measured": len(rs.lag_samples),
                        "lockshield_learned": rs.lockshield_learned,
                        "relearns": rs.est.relearns,
                        "heating_kph": self._heating_view(rs),
                        "warm_up": self._warm_up_view(rs, scheduled),
                        # Where it was learned (ADR-0007): learning updates by condition
                        # (`live_burner`, `live_relay`, `dry_burner`, `dry_relay`,
                        # `unknown`), the learner version and the dates of the first and
                        # latest update.
                        "learned": _learned_view(rs.learned),
                    },
                    reason=reason.message if (reason := reasons_by_room.get(rc.id)) else None,
                    # The code of that reason, such as `demand.pooled` (spec 5.3).
                    reason_code=reason.code if reason else None,
                    # Valve checks (spec 7). `untrusted`: stuck or leaking. `misses`:
                    # burns in a row with no warming when open. `leak_burns`: of the
                    # last 5 judged burns, those in which it warmed while shut.
                    # `rejected`: TRV settings the device would not take (reconciler).
                    valve={
                        "untrusted": rs.valve.untrusted or rs.valve.leaking,
                        "misses": rs.valve.misses,
                        "leaking": rs.valve.leaking,
                        "leak_burns": rs.valve.leak_burns,
                        "rejected": list(rs.rejected),
                    },
                )
            rooms.append(item)

        guard = st.boiler
        sc = st.short_cycle
        oil_tank = self.oil_tank_view()
        burns, stores = _intervals(self.relay_history, now)
        alerts = list(acts.alerts) if acts else []
        if self._tick_failures >= FAILURES_BEFORE_ALERT:
            alerts.insert(0, LOOP_FAILED)
        return {
            "now": now,
            "minute_of_day": self.driver.wall_minutes(),
            "mode": self.mode.value,  # the user's choice; `away.frost` says if it is held
            "away": self.away_view(),
            # Quiet hours (spec 5.10): `window` as "22:30-06:00" or null when off,
            # `active` while they hold, and `until`, the local HH:MM they end.
            "quiet": self.quiet_view(),
            "outdoor": snap.outdoor if snap else None,
            # Where `outdoor` came from: `source` (`zigbee`, `home_assistant`, `simulated`
            # or null when 5 °C is assumed), its age, and the last Home Assistant report.
            "outdoor_reading": self.outdoor_view(),
            # The oil tank (radiate.core.tank). Untrusted: nothing decides from it.
            "oil_tank": oil_tank,
            # What the boiler and each other oil appliance use and cost (radiate.core.oil).
            "oil": self.oil_view(oil_tank),
            "boiler": {
                "state": guard.state.value,
                "relay": acts.heating_relay if acts else False,
                "burn_elapsed_s": guard.burn_elapsed(now)
                if guard.state is BoilerState.FIRING
                else 0,
                "state_elapsed_s": now - guard.since,
                "starts_last_hour": guard.starts_last_hour(now),
                # Times the burner itself lit in the last hour, for heating or hot water,
                # from power metering (None: not metered). `starts_last_hour` is the relay.
                "burner_starts_last_hour": st.ledger.burner_starts_last_hour(now),
                # Hand-back (spec 5.7): this burn was started outside Radiate (the Shelly
                # watchdog, a manual switch) and adopted, so it gets a full minimum burn.
                "adopted": guard.state is BoilerState.FIRING and guard.external,
                # Safe mode: the relay is left to the Shelly watchdog.
                "watchdog_handover": acts.watchdog_handover if acts else False,
                "predicted_burn_min": round(st.allocation.t_star_h * 60) if st.allocation else 0,
                # Minutes of full radiator output the calling rooms need (spec 5.3).
                "pooled_demand_min": round(st.pooled_demand_s / 60, 1),
                "supply": round(st.supply, 3),
                # Effective minimum off, raised while short-cycling was seen (spec 7).
                "min_off_s": sc.min_off_s(self.cfg.boiler.min_off_s),
                "short_cycle": {
                    "extra_off_min": round(sc.extra_off_s / 60),
                    "ends_in_h": round(max(0.0, sc.until - now) / 3600, 1),
                }
                if sc.extra_off_s > 0 and sc.until is not None
                else None,
                # The burner firing for heating, from the relay's power metering (None:
                # not metered). `relay` is Radiate's command; this is the boiler.
                "burner": snap.heating_burner if snap else None,
                # False: the relay could not be read this tick (no Shelly, unreachable).
                "relay_read": snap.relay_observed if snap else False,
            },
            "store": {
                "relay": acts.store_relay if acts else False,
                "boost": now < self.store_boost_until,
                "burner": snap.store_burner if snap else None,
            },
            "rooms": rooms,
            # Burner hours, starts, burns, litres and the balance score per local day.
            "accounting": {
                "today": st.ledger.summary(self.cfg.boiler.nozzle_lph),
                "yesterday": st.ledger.history[-1] if st.ledger.history else None,
            },
            "timeline": {"burns": burns, "store": stores, "window_s": 86400},
            "alerts": [a.message for a in alerts],
            # The same alerts with their codes, for clients that act on them.
            "alert_details": [
                {"code": a.code, "message": a.message, "room_id": a.room_id} for a in alerts
            ],
            "telemetry": self.driver.telemetry(),
            "settings": self.settings(),
            # Learned state dropped, migrated or reset in the last 14 days (ADR-0007),
            # oldest first: {"at" (Unix s), "code", "message", "room_id"}.
            "learning_notes": [
                n for n in self.learning_notes if self.wall() - n["at"] <= LEARNING_NOTES_S
            ],
        }


OUTDOOR_KEY = "outdoor_ha"
METERS_KEY = "burner_meters"
TANK_KEY = "oil_tank"
TANK_LAST_KEY = "oil_tank_last"
COSTS_KEY = "oil_costs"
# Faults in what the appliances use and cost: the figures, the last day's, or what is on.
COST_FAULTS = ("costs", "costs_day", "switches")
HA_PERSONS_KEY = "ha_persons"


def _learned_view(p: Provenance) -> dict:
    def iso(day: int | None) -> str | None:
        if day is None or not 1 <= day <= 3652059:
            return None
        return datetime.fromordinal(day).date().isoformat()

    return {
        "learner": p.learner,
        "code": p.code,
        "since": iso(p.first_day),
        "latest": iso(p.last_day),
        "updates": dict(p.updates),
    }


def _restore_notes(saved: tuple | None, wall: float) -> list[dict]:
    """Saved learning notes from the last LEARNING_NOTES_S; malformed ones are dropped."""
    if saved is None or not isinstance(saved[0], list):
        return []
    notes = []
    for n in saved[0]:
        if not isinstance(n, dict) or not isinstance(n.get("message"), str):
            continue
        at = n.get("at")
        if isinstance(at, bool) or not isinstance(at, (int, float)):
            continue
        if wall - at > LEARNING_NOTES_S:
            continue
        room = n.get("room_id")
        notes.append(
            {
                "at": float(at),
                "code": n["code"] if isinstance(n.get("code"), str) else "learning.restore",
                "message": n["message"],
                "room_id": room if isinstance(room, str) else None,
            }
        )
    return notes[-LEARNING_NOTES_MAX:]


def _restore_outdoor(data: object) -> OutdoorReading | None:
    """The saved Home Assistant outdoor reading, or None if there is none or it is bad."""
    if not isinstance(data, dict):
        return None
    t, at, source = data.get("temperature_c"), data.get("measured_at"), data.get("source")
    if not plausible(t) or isinstance(at, bool) or not isinstance(at, (int, float)):
        return None
    return OutdoorReading(float(t), float(at), source if isinstance(source, str) else None)


def _restore_ha_persons(data: object) -> list[dict] | None:
    """The saved report of Home Assistant's `person` entities, or None if it is bad."""
    if not isinstance(data, list):
        return None
    persons = []
    for p in data:
        if not isinstance(p, dict):
            return None
        entity_id, name = p.get("entity_id"), p.get("name")
        if not isinstance(entity_id, str) or not entity_id.startswith("person."):
            return None
        if not isinstance(name, str):
            return None
        persons.append({"entity_id": entity_id, "name": name})
    return persons


def _intervals(history: deque[tuple[float, bool, bool]], now: float) -> tuple[list, list]:
    burns: list[list[float]] = []
    stores: list[list[float]] = []
    for idx, out in ((1, burns), (2, stores)):
        start = None
        for item in history:
            t, on = item[0], item[idx]
            if on and start is None:
                start = t
            elif not on and start is not None:
                out.append([start - now, t - now])
                start = None
        if start is not None:
            out.append([start - now, 0.0])
    return burns, stores
