import json

from radiate.config import parse_week
from radiate.core.types import ValveAction
from radiate.drivers.z2m import (
    DeviceStore,
    TrvWriter,
    is_available,
    parse_availability,
    parse_rejection,
    reading_age,
    scheduled_setpoint,
    upcoming_setpoint,
)

TRV_STATE = {
    "local_temperature": 19.5,
    "running_state": "heat",
    "occupied_heating_setpoint": 20.5,
    "system_mode": "auto",
    "valve_opening_degree": 60,
    "valve_closing_degree": 100,
    "temperature_sensor_select": "remote_temperature",
    "smart_temperature_control": False,
    "battery": 87,
    "linkquality": 120,
}


def action(opening=60, setpoint=20.5, ext=19.8, pre=None):
    return ValveAction("r", setpoint, opening, 100, ext, pre)


# --- reading -------------------------------------------------------------------------


def test_availability_formats():
    assert parse_availability(b'{"state":"online"}') is True
    assert parse_availability(b'{"state":"offline"}') is False
    assert parse_availability(b"online") is True
    assert parse_availability(b"garbage") is None


def test_store_routes_known_devices_only():
    store = DeviceStore("zigbee2mqtt", {"trv_a", "upstairs/temp"})
    assert store.handle("zigbee2mqtt/trv_a", json.dumps(TRV_STATE), 10.0) == "trv_a"
    assert store.handle("zigbee2mqtt/other", b"{}", 10.0) is None
    assert store.bridge_online is None
    assert store.handle("zigbee2mqtt/bridge/state", b'{"state":"online"}', 10.0) is None
    assert store.bridge_online is True
    store.handle("zigbee2mqtt/bridge/state", b"offline", 10.0)
    assert store.bridge_online is False
    assert store.handle("zigbee2mqtt/trv_a/availability", b'{"state":"offline"}', 11.0)
    # Friendly names may contain slashes.
    assert store.handle("zigbee2mqtt/upstairs/temp", b'{"temperature":18.2}', 12.0)
    assert store.get("upstairs/temp").number("temperature") == 18.2
    dev = store.get("trv_a")
    assert dev.number("local_temperature") == 19.5 and dev.available is False
    assert store.set_topic("trv_a") == "zigbee2mqtt/trv_a/set"


def test_bad_payload_is_ignored():
    store = DeviceStore("z2m", {"s"})
    store.handle("z2m/s", b"not json", 1.0)
    store.handle("z2m/s", b"[1,2]", 1.0)
    assert store.get("s").last_message is None


def test_reading_age_and_availability():
    store = DeviceStore("z", {"s"})
    store.handle("z/s", b'{"temperature": 18.0}', 0.0)
    dev = store.get("s")
    assert reading_age(dev, "temperature", 1800.0, 3600.0) == 0.0
    assert reading_age(dev, "temperature", 4000.0, 3600.0) == 4000.0
    assert reading_age(dev, "humidity", 10.0, 3600.0) is None
    assert is_available(dev, 7000.0, 3600.0) and not is_available(dev, 7300.0, 3600.0)
    store.handle("z/s/availability", b'{"state":"offline"}', 10.0)
    assert reading_age(dev, "temperature", 20.0, 3600.0) == 20.0
    assert not is_available(dev, 20.0, 3600.0)


# --- writing -------------------------------------------------------------------------


def test_first_plan_sends_governed_settings():
    w = TrvWriter("trv_a", remote_sensor=True)
    (write,) = w.plan(action(), None, 0.0, scheduled=20.5)
    assert write.device == "trv_a" and write.delay_s == 0
    assert write.payload == {
        "valve_closing_degree": 100,
        "smart_temperature_control": False,
        "system_mode": "auto",  # and no setpoint, which would end `auto`
        "temperature_sensor_select": "remote_temperature",
        "valve_opening_degree": 60,
        "external_temperature_input": 19.8,
    }
    # Off its schedule, or with no schedule to compare with, it holds the setpoint in `heat`.
    for scheduled in (16.0, None):
        (write,) = TrvWriter("t", remote_sensor=True).plan(action(), None, 0.0, scheduled=scheduled)
        assert write.payload["system_mode"] == "heat"
        assert write.payload["occupied_heating_setpoint"] == 20.5


def test_only_changes_are_sent():
    w = TrvWriter("t", remote_sensor=True)
    w.plan(action(), None, 0.0)
    assert w.plan(action(ext=19.9), None, 60.0) == []  # under 0.2 K
    (write,) = w.plan(action(setpoint=21.0, ext=19.9), None, 120.0)
    assert write.payload == {"occupied_heating_setpoint": 21.0}


def test_external_keepalive():
    w = TrvWriter("t", remote_sensor=True, keepalive_s=1500)
    w.plan(action(), None, 0.0)
    assert w.plan(action(), None, 1400.0) == []
    (write,) = w.plan(action(), None, 1500.0)
    assert write.payload == {"external_temperature_input": 19.8}


def test_external_clamped_and_skipped_without_sensor():
    w = TrvWriter("t", remote_sensor=True)
    (write,) = w.plan(action(ext=-3.0), None, 0.0)
    assert write.payload["external_temperature_input"] == 0.0
    w2 = TrvWriter("t", remote_sensor=False)
    (write,) = w2.plan(action(ext=None), None, 0.0)
    assert "external_temperature_input" not in write.payload
    assert write.payload["temperature_sensor_select"] == "local_temperature"


def test_stale_room_sensor_stops_external_updates():
    w = TrvWriter("t", remote_sensor=True)
    w.plan(action(), None, 0.0)
    # Core passes None when the room sensor is stale; the TRV reverts by itself.
    assert w.plan(action(ext=None), None, 3600.0) == []


def test_close_bump():
    w = TrvWriter("t", remote_sensor=True, close_bump_delay_s=5.0)
    w.plan(action(opening=80), None, 0.0)
    first, second = w.plan(action(opening=40, pre=50), None, 900.0)
    assert first.payload == {"valve_opening_degree": 50} and first.delay_s == 0
    assert second.payload == {"valve_opening_degree": 40} and second.delay_s == 5.0


def test_reconciler_resends_then_gives_up():
    store = DeviceStore("z", {"t"})
    w = TrvWriter("t", remote_sensor=True)
    w.plan(action(opening=60), None, 0.0, scheduled=20.5)
    store.handle("z/t", json.dumps({**TRV_STATE, "valve_opening_degree": 30}), 10.0)
    echo = store.get("t")
    assert w.plan(action(opening=60), echo, 200.0, scheduled=20.5) == []  # inside the grace period
    (write,) = w.plan(action(opening=60), echo, 301.0, scheduled=20.5)
    assert write.payload == {"valve_opening_degree": 60}
    (write,) = w.plan(action(opening=60), echo, 602.0, scheduled=20.5)
    assert w.plan(action(opening=60), echo, 903.0, scheduled=20.5) == []
    assert "valve_opening_degree" in w.failed
    # A new target clears the failure.
    (write,) = w.plan(action(opening=70), echo, 1000.0, scheduled=20.5)
    assert write.payload == {"valve_opening_degree": 70} and not w.failed


def test_a_failed_setting_is_retried_and_clears_when_it_lands():
    store = DeviceStore("z", {"t"})
    w = TrvWriter("t", remote_sensor=True)
    store.handle("z/t", json.dumps({**TRV_STATE, "valve_opening_degree": 30}), 0.0)
    for now in (0.0, 301.0, 602.0, 903.0):
        w.plan(action(), store.get("t"), now, scheduled=20.5)
    assert "valve_opening_degree" in w.failed
    assert w.plan(action(ext=None), store.get("t"), 1800.0, scheduled=20.5) == []  # not every tick
    (write,) = w.plan(action(ext=None), store.get("t"), 602.0 + 3600, scheduled=20.5)
    assert write.payload == {"valve_opening_degree": 60}
    assert "valve_opening_degree" in w.failed  # reported until it lands
    store.handle("z/t", json.dumps(TRV_STATE), 4300.0)
    assert w.plan(action(ext=None), store.get("t"), 4310.0, scheduled=20.5) == [] and not w.failed


# --- `auto` and `heat` (ADR-0010) ---------------------------------------------------------


class Trvzb:
    """How a TRVZB takes `system_mode` and a setpoint, from the reference install's log: a
    setpoint written in `auto` drops it to `heat`; entering `auto` applies its schedule."""

    def __init__(self, scheduled: float):
        self.scheduled, self.mode, self.setpoint, self.changes = scheduled, "heat", 16.0, 0
        self.store = DeviceStore("z", {"t"})

    def take(self, writes, now: float):
        for write in writes:
            for key, value in write.payload.items():
                before = self.mode
                if key == "system_mode":
                    self.mode = value
                    if value == "auto":
                        self.setpoint = self.scheduled
                elif key == "occupied_heating_setpoint":
                    self.setpoint, self.mode = value, "heat"
                self.changes += self.mode != before
        state = {"system_mode": self.mode, "occupied_heating_setpoint": self.setpoint}
        self.store.handle("z/t", json.dumps({**TRV_STATE, **state}), now)

    def run(self, w, setpoint, start, minutes, believed=None):
        believed = self.scheduled if believed is None else believed
        for m in range(start, start + minutes):
            echo = self.store.get("t") if m else None
            act = action(setpoint=setpoint, ext=None)
            self.take(w.plan(act, echo, m * 60.0, scheduled=believed), m * 60.0)


def test_a_setpoint_off_the_schedule_holds_in_heat_without_flapping():
    trv, w = Trvzb(scheduled=16.0), TrvWriter("t", remote_sensor=True)
    trv.run(w, 20.5, 0, 180)
    assert (trv.mode, trv.setpoint, trv.changes) == ("heat", 20.5, 0)
    assert not w.failed


def test_back_on_the_schedule_the_trv_returns_to_auto_and_stays():
    trv, w = Trvzb(scheduled=16.0), TrvWriter("t", remote_sensor=True)
    trv.run(w, 20.5, 0, 30)
    trv.run(w, 16.0, 30, 180)
    assert (trv.mode, trv.setpoint, trv.changes) == ("auto", 16.0, 1)
    # Its schedule moves on by itself, in step with Radiate's setpoint.
    trv.scheduled = trv.setpoint = 20.0
    trv.run(w, 20.0, 210, 180)
    assert (trv.mode, trv.setpoint, trv.changes) == ("auto", 20.0, 1)
    assert not w.failed


def test_a_trv_whose_schedule_disagrees_is_held_in_heat():
    # Its clock is out, or it lost the schedule: Radiate's setpoint wins, without a flap.
    trv, w = Trvzb(scheduled=12.0), TrvWriter("t", remote_sensor=True)
    trv.run(w, 18.0, 0, 55, believed=18.0)
    assert (trv.mode, trv.setpoint) == ("heat", 18.0)
    assert trv.changes == 2  # into `auto` once, and out again
    assert not w.failed


def test_a_trv_resting_in_auto_stays_still_through_quiet_hours():
    # The valve's week starts its warm period by the fixed preheat, at 05:30, inside quiet
    # hours (22:30 to 06:00). Radiate holds 12 °C until they end.
    week, quiet = parse_week("00:00/12 05:30/18 22:00/12").trvzb_payload(), ((1350, 360), None)
    trv, w = Trvzb(scheduled=12.0), TrvWriter("t", remote_sensor=True)
    setpoints = set()
    for m in range(4 * 60, 6 * 60):
        trv.scheduled = scheduled_setpoint(week, 0, m)
        if trv.mode == "auto":
            trv.setpoint = trv.scheduled  # it moves by itself, before Radiate's next tick
        setpoints.add(trv.setpoint)
        ahead = upcoming_setpoint(week, 0, m, quiet)
        echo, now = trv.store.get("t"), m * 60.0
        act = action(setpoint=12.0, ext=None)
        trv.take(w.plan(act, echo, now, scheduled=trv.scheduled, upcoming=ahead), now)
        if m == 5 * 60:
            assert trv.mode == "auto"
            setpoints.clear()
    assert setpoints == {12.0} and trv.mode == "heat"


def test_upcoming_setpoint_only_inside_quiet_hours():
    week = parse_week("00:00/16 06:00/20 22:00/12").trvzb_payload()
    night = ((1350, 360), None)
    assert upcoming_setpoint(week, 0, 5 * 60, night) == 16
    assert upcoming_setpoint(week, 0, 5 * 60 + 55, night) is None  # quiet hours end with it
    assert upcoming_setpoint(week, 6, 23 * 60 + 57, night) == 16  # over midnight, into Monday
    assert upcoming_setpoint(week, 0, 12 * 60, night) is None
    assert upcoming_setpoint(week, 0, 5 * 60, (None, None)) is None


def test_scheduled_setpoint():
    week = parse_week("00:00/16 07:00/20 22:00/16").trvzb_payload()
    assert scheduled_setpoint(week, 0, 0) == 16
    assert scheduled_setpoint(week, 6, 7 * 60) == 20
    assert scheduled_setpoint(week, 3, 23 * 60) == 16
    assert scheduled_setpoint({}, 0, 0) is None
    assert scheduled_setpoint({"weekly_schedule_monday": "nonsense"}, 0, 0) is None


def test_setpoint_changed_on_the_valve_is_reasserted():
    store = DeviceStore("z", {"t"})
    w = TrvWriter("t", remote_sensor=True)
    w.plan(action(setpoint=21.0), None, 0.0)
    store.handle(
        "z/t",
        json.dumps({**TRV_STATE, "system_mode": "heat", "occupied_heating_setpoint": 16}),
        500.0,
    )
    (write,) = w.plan(action(setpoint=21.0), store.get("t"), 621.0)
    assert write.payload == {"occupied_heating_setpoint": 21.0}


def test_schedule_mirror_sent_once_and_on_change():
    week = parse_week("00:00/16 07:00/20 22:00/16")
    w = TrvWriter("t", remote_sensor=True)
    (write,) = w.plan(action(), None, 0.0, week.trvzb_payload())
    assert write.payload["weekly_schedule_monday"] == "00:00/16 07:00/20 22:00/16"
    assert w.plan(action(), None, 60.0, week.trvzb_payload()) == []
    other = parse_week("00:00/16 06:00/20").trvzb_payload()
    (write,) = w.plan(action(), None, 120.0, other)
    assert set(write.payload) == set(other)


def test_no_mirror_runs_heat_mode():
    w = TrvWriter("t", remote_sensor=True, schedule_mirror=False)
    week = parse_week("00:00/16").trvzb_payload()
    (write,) = w.plan(action(), None, 0.0, week)
    assert write.payload["system_mode"] == "heat"
    assert not any(k.startswith("weekly_schedule") for k in write.payload)


def test_forget_resends_everything():
    w = TrvWriter("t", remote_sensor=True)
    w.plan(action(), None, 0.0)
    w.forget()
    (write,) = w.plan(action(), None, 10.0)
    assert len(write.payload) == 7


# --- settings a TRV does not support ---------------------------------------------------

# Zigbee2MQTT 2.x logs a failed write on `bridge/logging` (`lib/extension/publish.ts`).
UNSUPPORTED_LOG = {
    "level": "error",
    "message": (
        "z2m: Publish 'set' 'smart_temperature_control' to 'trv_a' failed: 'Error: ZCL "
        'command 0x847127fffe1a2b3c/1 hvacThermostat.write({"6000":{"value":0,'
        "\"type\":16}}, {}) failed (Status 'UNSUPPORTED_ATTRIBUTE')'"
    ),
}


def test_parse_rejection_reads_unsupported_and_unknown_keys():
    assert parse_rejection(UNSUPPORTED_LOG) == ("trv_a", "smart_temperature_control")
    no_converter = {
        "level": "error",
        "message": "No converter available for 'smart_temperature_control' on 'trv a/b': (false)",
    }
    assert parse_rejection(no_converter) == ("trv a/b", "smart_temperature_control")
    timeout = {
        "level": "error",
        "message": "Publish 'set' 'system_mode' to 'trv_a' failed: 'Error: Timeout'",
    }
    assert parse_rejection(timeout) is None  # may work next time: the reconciler retries
    assert parse_rejection({"level": "info", "message": "MQTT publish"}) is None
    assert parse_rejection("not an object") is None


def test_store_records_a_rejected_setting_on_the_device():
    store = DeviceStore("zigbee2mqtt", {"trv_a"})
    store.handle("zigbee2mqtt/bridge/logging", json.dumps(UNSUPPORTED_LOG), 1.0)
    assert store.get("trv_a").unsupported == {"smart_temperature_control"}
    store.handle("zigbee2mqtt/bridge/logging", b"garbage", 2.0)
    assert store.get("trv_a").unsupported == {"smart_temperature_control"}


def test_an_unsupported_setting_is_not_sent_again_and_blocks_nothing():
    store = DeviceStore("zigbee2mqtt", {"trv_a"})
    w = TrvWriter("trv_a", remote_sensor=True)
    w.plan(action(), store.get("trv_a"), 0.0)
    store.handle("zigbee2mqtt/bridge/logging", json.dumps(UNSUPPORTED_LOG), 1.0)
    echo = store.get("trv_a")
    assert w.plan(action(opening=40), echo, 60.0)[0].payload == {"valve_opening_degree": 40}
    # The TRV rejoins: everything else is sent again, that setting is not.
    w.forget()
    (write,) = w.plan(action(), echo, 120.0)
    assert "smart_temperature_control" not in write.payload
    assert write.payload["valve_closing_degree"] == 100
    assert write.payload["occupied_heating_setpoint"] == 20.5
    # Turning off adaptive PID on a TRV that has none loses nothing: not a failure.
    assert w.failed == set()


def test_a_governed_setting_the_device_does_not_expose_is_skipped():
    w = TrvWriter("trv_a", remote_sensor=True)
    exposes = frozenset(TRV_STATE) - {"smart_temperature_control"}
    (write,) = w.plan(action(), None, 0.0, exposes=exposes)
    assert "smart_temperature_control" not in write.payload
    assert write.payload["valve_closing_degree"] == 100
    # Unknown exposes (no bridge/devices yet): sent as before.
    w2 = TrvWriter("trv_a", remote_sensor=True)
    assert "smart_temperature_control" in w2.plan(action(), None, 0.0, exposes=None)[0].payload


def test_an_essential_setting_the_trv_rejects_is_reported():
    store = DeviceStore("zigbee2mqtt", {"trv_a"})
    w = TrvWriter("trv_a", remote_sensor=True)
    w.plan(action(), store.get("trv_a"), 0.0)
    log = dict(UNSUPPORTED_LOG)
    log["message"] = log["message"].replace("smart_temperature_control", "valve_opening_degree")
    store.handle("zigbee2mqtt/bridge/logging", json.dumps(log), 1.0)
    writes = w.plan(action(opening=30, setpoint=21.0), store.get("trv_a"), 60.0)
    assert writes[0].payload == {"occupied_heating_setpoint": 21.0}
    assert w.failed == {"valve_opening_degree"}  # shown as rejected, and alerted


def _rejection(key: str, device: str = "trv_a") -> str:
    message = UNSUPPORTED_LOG["message"].replace("smart_temperature_control", key)
    return json.dumps({"level": "error", "message": message.replace("'trv_a'", f"'{device}'")})


def test_a_friendly_name_with_an_apostrophe_is_read_whole():
    no_converter = {
        "level": "error",
        "message": "No converter available for 'system_mode' on 'Jo's room TRV': (\"auto\")",
    }
    assert parse_rejection(no_converter) == ("Jo's room TRV", "system_mode")
    bare = {"level": "error", "message": "No converter available for 'system_mode' on 'Jo's'"}
    assert parse_rejection(bare) == ("Jo's", "system_mode")
    publish = json.loads(_rejection("system_mode", "Jo's room TRV"))
    assert parse_rejection(publish) == ("Jo's room TRV", "system_mode")


def test_only_an_optional_setting_is_skipped_for_good():
    store = DeviceStore("zigbee2mqtt", {"trv_a"})
    store.handle("zigbee2mqtt/bridge/logging", _rejection("smart_temperature_control"), 1.0)
    store.handle("zigbee2mqtt/bridge/logging", _rejection("system_mode"), 1.0)
    dev = store.get("trv_a")
    assert dev.unsupported == {"smart_temperature_control"}
    assert dev.rejected == {"system_mode": 1.0}


def test_a_rejected_essential_setting_is_retried_after_an_hour():
    store = DeviceStore("zigbee2mqtt", {"trv_a"})
    w = TrvWriter("trv_a", remote_sensor=True)
    w.plan(action(), store.get("trv_a"), 0.0)
    store.handle("zigbee2mqtt/bridge/logging", _rejection("valve_opening_degree"), 1.0)
    store.handle("zigbee2mqtt/bridge/logging", _rejection("smart_temperature_control"), 1.0)
    echo = store.get("trv_a")
    assert w.plan(action(opening=30), echo, 60.0) == []
    assert w.failed == {"valve_opening_degree"}
    (keepalive,) = w.plan(action(opening=30), echo, 3599.0)
    assert keepalive.payload == {"external_temperature_input": 19.8}
    # The rejection has expired: the failure may have been passing, or the TRV's
    # firmware updated. Sent again; the optional setting stays skipped.
    (write,) = w.plan(action(opening=30), echo, 3602.0)
    assert write.payload == {"valve_opening_degree": 30}
    assert w.failed == set()
    # Rejected again: skipped and reported for another hour.
    store.handle("zigbee2mqtt/bridge/logging", _rejection("valve_opening_degree"), 3603.0)
    assert w.plan(action(opening=35), echo, 3660.0) == []
    assert w.failed == {"valve_opening_degree"}


def test_a_rejected_external_temperature_is_reported_and_retried():
    store = DeviceStore("zigbee2mqtt", {"trv_a"})
    w = TrvWriter("trv_a", remote_sensor=True)
    w.plan(action(ext=19.0), store.get("trv_a"), 0.0)
    store.handle("zigbee2mqtt/bridge/logging", _rejection("external_temperature_input"), 1.0)
    echo = store.get("trv_a")
    assert w.plan(action(ext=20.0), echo, 60.0) == []
    assert w.failed == {"external_temperature_input"}
    (write,) = w.plan(action(ext=20.0), echo, 3700.0)
    assert write.payload == {"external_temperature_input": 20.0}
    assert w.failed == set()
