"""Zigbee2MQTT mapping for the Sonoff TRVZB and SNZB-02B (spec 3, 4.5).

Pure: no MQTT, no clock. The caller passes monotonic `now` and raw messages in, and
gets device readings and `/set` payloads out. The MQTT transport lives in
`radiate.drivers.mqtt`.

Attribute names and value ranges are from the Zigbee2MQTT converter
(`zigbee-herdsman-converters` `src/devices/sonoff.ts`, TRVZB definition):

- `occupied_heating_setpoint` 4 to 35 °C in 0.5 steps
- `system_mode` off, auto, heat; `running_state` idle, heat
- `valve_opening_degree`, `valve_closing_degree` 0 to 100 % (fw >= 1.1.4)
- `external_temperature_input` 0 to 99.9 °C in 0.1 steps (fw >= 1.2.1)
- `temperature_sensor_select` local_temperature, remote_temperature, remote_source_offline
- `smart_temperature_control` true/false (adaptive PID; disables opening limits)
- `weekly_schedule_<day>` "HH:mm/temp ...", used when `system_mode` is auto

A TRV may not support every governed setting: TRVZB firmware 1.3.0 rejects
`smart_temperature_control` with `UNSUPPORTED_ATTRIBUTE`. Zigbee2MQTT writes each key of
a `/set` payload separately and logs a failure on `bridge/logging` as
`Publish 'set' '<key>' to '<device>' failed: '...'`, or `No converter available for
'<key>' on '<device>'` for a key the converter lacks (`lib/extension/publish.ts`).
Radiate stops sending an optional setting (`OFF_IF_PRESENT`) for good once the device
rejects it, and a governed setting its definition doesn't expose (`bridge/devices`). Any
other rejected setting is skipped, reported as `driver.write_failed`, and sent again once
the rejection is `REJECT_RETRY_S` old: the TRV needs it, and the failure may pass.
"""

from __future__ import annotations

import json
import re
from dataclasses import dataclass, field
from typing import Any

from radiate.core.quiet import DAY_MIN, quiet_until_any
from radiate.core.types import ValveAction

from .devices import BridgeDevice, parse_bridge_devices

GOVERNED_STATIC = {
    "valve_closing_degree": 100,
    "smart_temperature_control": False,
}
# Settings only sent to turn something off: a TRV without them loses nothing, so their
# absence is not a failure. Adaptive PID would disable the opening limits, so it is
# turned off where it exists.
OFF_IF_PRESENT = frozenset({"smart_temperature_control"})
_PUBLISH_FAILED = re.compile(r"Publish 'set' '([^']+)' to '(.+?)' failed: .*UNSUPPORTED_ATTRIBUTE")
# The friendly name may itself hold a quote: it runs to the last quote before the
# optional `: (value)` that Zigbee2MQTT appends.
_NO_CONVERTER = re.compile(r"No converter available for '([^']+)' on '(.+)'(?:: \(.*\))?$")
REJECT_RETRY_S = 60 * 60  # a rejected essential setting is tried again after this
SETPOINT_MIN, SETPOINT_MAX = 4.0, 35.0
EXTERNAL_MIN, EXTERNAL_MAX = 0.0, 99.9
RECONCILE_GRACE_S = 5 * 60
SETPOINT_GRACE_S = 2 * 60  # the TRV's own schedule can move the setpoint at a transition
# Leave `auto` this long before a change in the TRV's schedule that Radiate won't follow,
# so a TRV whose clock runs a little fast doesn't move first.
MIRROR_LEAD_MIN = 5
MAX_ATTEMPTS = 3
# Echo tolerances: values within these are treated as matching.
TOLERANCE = {
    "occupied_heating_setpoint": 0.26,
    "external_temperature_input": 0.15,
    "valve_opening_degree": 1.0,
    "valve_closing_degree": 1.0,
}


def parse_json(payload: bytes | str) -> dict[str, Any]:
    """A Zigbee2MQTT state message as a dict, or {} if it is not a JSON object."""
    try:
        data = json.loads(payload)
    except (ValueError, TypeError):
        return {}
    return data if isinstance(data, dict) else {}


def parse_availability(payload: bytes | str) -> bool | None:
    """`{"state": "online"}` (current) or bare `online` (legacy)."""
    text = payload.decode() if isinstance(payload, bytes) else payload
    text = text.strip()
    data = parse_json(text)
    state = data.get("state") if data else text.strip('"')
    if state == "online":
        return True
    if state == "offline":
        return False
    return None


def _num(v: Any) -> float | None:
    if isinstance(v, bool) or not isinstance(v, (int, float)):
        return None
    return float(v)


def parse_rejection(entry: Any) -> tuple[str, str] | None:
    """(device, key) for a `bridge/logging` entry saying a device can't take a setting:
    the write failed with UNSUPPORTED_ATTRIBUTE, or the converter has no such key.
    Other failures (a timeout) may work next time, so they return None."""
    if not isinstance(entry, dict) or entry.get("level") != "error":
        return None
    message = entry.get("message")
    if not isinstance(message, str):
        return None
    match = _PUBLISH_FAILED.search(message) or _NO_CONVERTER.search(message)
    return (match.group(2), match.group(1)) if match else None


@dataclass(slots=True)
class Device:
    """Latest known state of one Zigbee2MQTT device."""

    values: dict[str, Any] = field(default_factory=dict)
    seen: dict[str, float] = field(default_factory=dict)  # attribute -> monotonic time
    last_message: float | None = None
    available: bool | None = None  # None: Z2M availability not reported
    # Optional settings Zigbee2MQTT said the device can't take (`parse_rejection`). Kept
    # while the process runs, across the device going offline and back.
    unsupported: set[str] = field(default_factory=set)
    # Other rejected settings, with the monotonic time of the latest rejection.
    rejected: dict[str, float] = field(default_factory=dict)
    # Attributes whose value was remembered from before a restart, not heard since.
    restored: set[str] = field(default_factory=set)

    def update(self, data: dict[str, Any], now: float) -> None:
        for key, value in data.items():
            self.values[key] = value
            self.seen[key] = now
            self.restored.discard(key)
        self.last_message = now

    def reject(self, key: str, now: float) -> None:
        """Zigbee2MQTT said this device can't take `key`."""
        if key in OFF_IF_PRESENT:
            self.unsupported.add(key)
        else:
            self.rejected[key] = now

    def blocked(self, now: float, retry_s: float = REJECT_RETRY_S) -> set[str]:
        """Settings not to send now: the unsupported ones, and those rejected within
        `retry_s`."""
        return self.unsupported | {k for k, at in self.rejected.items() if now - at < retry_s}

    def remember(self, key: str, value: float, age_s: float, now: float) -> bool:
        """Take a reading remembered from before a restart, `age_s` old, unless a newer
        one has arrived. Its age carries on from its true time, so the usual silence
        and stale limits apply. Returns whether it was taken."""
        at = now - age_s
        if key in self.seen and self.seen[key] >= at:
            return False
        self.values[key] = value
        self.seen[key] = at
        self.restored.add(key)
        return True

    def number(self, key: str) -> float | None:
        return _num(self.values.get(key))

    def age(self, key: str, now: float) -> float | None:
        at = self.seen.get(key)
        return None if at is None else now - at


class DeviceStore:
    """Routes Zigbee2MQTT messages for the devices Radiate knows about."""

    def __init__(self, base_topic: str, names: set[str]):
        self.base = base_topic.rstrip("/")
        self.devices: dict[str, Device] = {n: Device() for n in names}
        # Zigbee2MQTT's own state (`bridge/state`, its MQTT last will). While it is
        # offline, retained device availability can no longer be trusted.
        self.bridge_online: bool | None = None
        # Zigbee2MQTT's retained device list (`bridge/devices`), by friendly name. Its
        # routers are tracked too, for the devices view, though the house file does not
        # name them.
        self.bridge_devices: dict[str, BridgeDevice] = {}
        self._availability: dict[str, bool] = {}  # devices not tracked (yet)

    def subscriptions(self) -> list[str]:
        return [f"{self.base}/#"]

    def handle(self, topic: str, payload: bytes | str, now: float) -> str | None:
        """Apply one message. Returns the device name it updated, if any."""
        if not topic.startswith(self.base + "/"):
            return None
        rest = topic[len(self.base) + 1 :]
        if rest == "bridge/state":
            state = parse_availability(payload)
            if state is not None:
                self.bridge_online = state
            return None
        if rest == "bridge/logging":
            rejected = parse_rejection(parse_json(payload))
            if rejected is not None and rejected[0] in self.devices:
                self.devices[rejected[0]].reject(rejected[1], now)
            return None
        if rest == "bridge/devices":
            listed = parse_bridge_devices(payload)
            if listed is not None:
                self.bridge_devices = listed
                for name, info in listed.items():
                    if info.type == "Router" and name not in self.devices:
                        self.devices[name] = Device(available=self._availability.get(name))
            return None
        if rest.endswith("/availability"):
            name = rest[: -len("/availability")]
            state = parse_availability(payload)
            dev = self.devices.get(name)
            if dev is None:
                # Retained availability arrives before `bridge/devices` says which
                # devices are routers: keep it until then.
                if state is not None and not name.startswith("bridge/"):
                    self._availability[name] = state
                return None
            if state is not None:
                dev.available = state
            return name
        dev = self.devices.get(rest)
        if dev is None:
            return None
        data = parse_json(payload)
        if data:
            dev.update(data, now)
        return rest

    def get(self, name: str | None) -> Device | None:
        return self.devices.get(name) if name else None

    def routers(self) -> list[str]:
        """Zigbee2MQTT's routers, by friendly name, in its own order."""
        return [n for n, info in self.bridge_devices.items() if info.type == "Router"]

    def request_topic(self, what: str) -> str:
        return f"{self.base}/bridge/request/{what}"

    def response_topic(self, what: str) -> str:
        return f"{self.base}/bridge/response/{what}"

    def set_topic(self, name: str) -> str:
        return f"{self.base}/{name}/set"

    def get_topic(self, name: str) -> str:
        return f"{self.base}/{name}/get"


def is_available(dev: Device | None, now: float, max_silence_s: float) -> bool:
    """Z2M availability when reported, otherwise "heard from recently"."""
    if dev is None:
        return False
    if dev.available is not None:
        return dev.available
    return dev.last_message is not None and now - dev.last_message <= 2 * max_silence_s


def reading_age(dev: Device | None, key: str, now: float, max_silence_s: float) -> float | None:
    """Age of a reading as the core should see it.

    Battery sensors report on change and otherwise stay quiet for up to their maximum
    reporting interval. While a device is available and inside that interval, its
    last value still stands, so the age is 0. Beyond it the real age is returned and
    the core's staleness rules apply.
    """
    if dev is None:
        return None
    age = dev.age(key, now)
    if age is None:
        return None
    if age <= max_silence_s and dev.available is not False:
        return 0.0
    return age


def trv_get_payload() -> dict[str, str]:
    """Read request for the TRV attributes Radiate needs at start-up."""
    return {
        k: ""
        for k in (
            "local_temperature",
            "running_state",
            "occupied_heating_setpoint",
            "system_mode",
            "valve_opening_degree",
            "valve_closing_degree",
            "temperature_sensor_select",
        )
    }


# --- writing -----------------------------------------------------------------------------


@dataclass(frozen=True, slots=True)
class Write:
    device: str
    payload: dict[str, Any]
    delay_s: float = 0.0


@dataclass(slots=True)
class _Sent:
    value: Any
    at: float
    attempts: int = 1


@dataclass(slots=True)
class TrvWriter:
    """Decides what to send to one TRVZB so it stays in governed mode (spec 4.5).

    Writes only what changed, keeps the external temperature fresh, performs the
    close bump, mirrors the room schedule and re-sends settings whose echo disagrees
    (at most 3 attempts, then the setting is reported as failed).
    """

    device: str
    remote_sensor: bool  # room has its own sensor; else the TRV uses its internal one
    schedule_mirror: bool = True
    keepalive_s: float = 25 * 60
    min_external_change_k: float = 0.2
    close_bump_delay_s: float = 5.0
    reject_retry_s: float = REJECT_RETRY_S
    sent: dict[str, _Sent] = field(default_factory=dict)
    failed: set[str] = field(default_factory=set)
    schedule_sent: dict[str, str] | None = None
    heat_until: float | None = None  # the TRV's schedule disagreed in `auto`: stay in `heat`

    def desired(
        self, action: ValveAction, scheduled: float | None = None, upcoming: float | None = None
    ) -> dict[str, Any]:
        """The settings the TRV should hold. `scheduled`: the setpoint its own copy of
        the schedule has now, or None when unknown. `upcoming`: the one it is about to
        take, given only when Radiate will not follow it there.

        A TRVZB in `auto` that is sent a setpoint leaves for `heat`, and one that enters
        `auto` takes its schedule's setpoint. So `auto` holds only while the two agree
        (ADR-0010), and an unknown schedule counts as disagreeing.
        """
        want: dict[str, Any] = dict(GOVERNED_STATIC)
        want["valve_closing_degree"] = int(action.closing)
        agrees = scheduled is not None and all(
            _same("occupied_heating_setpoint", _setpoint(s), _setpoint(action.setpoint))
            for s in (scheduled, upcoming)
            if s is not None
        )
        want["system_mode"] = "auto" if self.schedule_mirror and agrees else "heat"
        want["temperature_sensor_select"] = (
            "remote_temperature" if self.remote_sensor else "local_temperature"
        )
        want["occupied_heating_setpoint"] = _setpoint(action.setpoint)
        want["valve_opening_degree"] = max(0, min(100, int(action.opening)))
        return want

    def plan(
        self,
        action: ValveAction,
        echo: Device | None,
        now: float,
        schedule: dict[str, str] | None = None,
        exposes: frozenset[str] | None = None,
        scheduled: float | None = None,
        upcoming: float | None = None,
    ) -> list[Write]:
        """The writes for `action`. `exposes` is what the device's definition offers,
        from `bridge/devices`, or None when unknown. `scheduled` is the setpoint
        `schedule` has now (`scheduled_setpoint`), `upcoming` the one it has
        MIRROR_LEAD_MIN from now when that falls in quiet hours."""
        want = self.desired(action, scheduled, upcoming)
        if self.heat_until is not None:
            if now < self.heat_until:
                want["system_mode"] = "heat"
            else:
                self.heat_until = None
        # In `auto` the TRV sets its own setpoint; writing one would end `auto`.
        follows = want["system_mode"] == "auto"
        payload: dict[str, Any] = {}
        if self.schedule_mirror and schedule is not None and schedule != self.schedule_sent:
            payload.update(schedule)  # before `auto`, which applies it
            self.schedule_sent = dict(schedule)
        bump: int | None = None
        # Not sent: settings the device rejected (for good if optional, else for
        # `reject_retry_s`), and governed settings its definition doesn't expose. Each is
        # dropped on its own, so the rest still go.
        skip = echo.blocked(now, self.reject_retry_s) if echo is not None else set()
        if exposes is not None:
            skip |= {k for k in GOVERNED_STATIC if k not in exposes}

        for key, value in want.items():
            if key in skip:
                self.sent.pop(key, None)
                if key not in OFF_IF_PRESENT:
                    self.failed.add(key)  # reported as rejected: the TRV needs it
                continue
            prev = self.sent.get(key)
            if prev is None or not _same(key, prev.value, value):
                if key == "valve_opening_degree" and action.pre_opening is not None and prev:
                    bump = max(0, min(100, int(action.pre_opening)))
                if not (follows and key == "occupied_heating_setpoint"):
                    payload[key] = value
                self.sent[key] = _Sent(value, now)
                self.failed.discard(key)
                continue
            if echo is None or key not in echo.values:
                continue
            # Reconciler: the device reports something other than what was sent.
            if _same(key, echo.values[key], value):
                prev.attempts = 1
                self.failed.discard(key)  # it landed after all
                continue
            if key in self.failed:
                if now - prev.at < self.reject_retry_s:
                    continue
                prev.attempts = 0  # the cause may have passed: try again
            at = prev.at
            if follows and key == "occupied_heating_setpoint" and "system_mode" in self.sent:
                at = max(at, self.sent["system_mode"].at)  # the TRV had to enter `auto` first
            grace = SETPOINT_GRACE_S if key == "occupied_heating_setpoint" else RECONCILE_GRACE_S
            if now - at < grace:
                continue
            if follows and key == "occupied_heating_setpoint":
                # The TRV's schedule or clock says otherwise. Hold Radiate's setpoint in
                # `heat` for a while rather than flip between the two.
                self.heat_until = now + self.reject_retry_s
                payload["system_mode"] = "heat"
                self.sent["system_mode"] = _Sent("heat", now)
            if prev.attempts >= MAX_ATTEMPTS:
                self.failed.add(key)
                continue
            payload[key] = value
            prev.at = now
            prev.attempts += 1

        ext = action.external_temperature
        if self.remote_sensor and ext is not None and "external_temperature_input" in skip:
            self.sent.pop("external_temperature_input", None)
            self.failed.add("external_temperature_input")
        elif self.remote_sensor and ext is not None:
            ext = round(max(EXTERNAL_MIN, min(EXTERNAL_MAX, ext)), 1)
            prev = self.sent.get("external_temperature_input")
            if (
                prev is None
                or abs(prev.value - ext) >= self.min_external_change_k
                or now - prev.at >= self.keepalive_s
            ):
                payload["external_temperature_input"] = ext
                self.sent["external_temperature_input"] = _Sent(ext, now)
                self.failed.discard("external_temperature_input")

        writes: list[Write] = []
        if bump is not None and bump > want["valve_opening_degree"]:
            # Close bump: open a little wider first, then settle on the new opening.
            first = dict(payload)
            first["valve_opening_degree"] = bump
            writes.append(Write(self.device, first))
            writes.append(
                Write(
                    self.device,
                    {"valve_opening_degree": want["valve_opening_degree"]},
                    self.close_bump_delay_s,
                )
            )
        elif payload:
            writes.append(Write(self.device, payload))
        return writes

    def forget(self) -> None:
        """Re-send everything next time (device rejoined or came back online)."""
        self.sent.clear()
        self.failed.clear()
        self.schedule_sent = None
        self.heat_until = None


WEEKDAYS = ("monday", "tuesday", "wednesday", "thursday", "friday", "saturday", "sunday")


def scheduled_setpoint(schedule: dict[str, str], weekday: int, minute: int) -> float | None:
    """The setpoint a TRVZB's weekly schedule has at a local time (Monday is 0), from the
    payload it was sent (`WeekSchedule.trvzb_payload`). None when it can't be read."""
    current = None
    for part in schedule.get(f"weekly_schedule_{WEEKDAYS[weekday % 7]}", "").split():
        try:
            at, setpoint = part.split("/")
            hours, minutes = at.split(":")
            start, value = int(hours) * 60 + int(minutes), float(setpoint)
        except ValueError:
            return None
        if start <= minute:
            current = value
    return current


def upcoming_setpoint(
    schedule: dict[str, str],
    weekday: int,
    minute: int,
    quiet: tuple[tuple[int, int] | None, ...],
) -> float | None:
    """The setpoint the TRV's schedule has MIRROR_LEAD_MIN from now, if that is inside
    `quiet` hours, where Radiate holds the valve still. None outside them: there Radiate
    takes the same change, or moves the setpoint back a minute later."""
    ahead = minute + MIRROR_LEAD_MIN
    if quiet_until_any(quiet, ahead) is None:
        return None
    return scheduled_setpoint(schedule, weekday + ahead // DAY_MIN, ahead % DAY_MIN)


def _setpoint(sp: float) -> float:
    return max(SETPOINT_MIN, min(SETPOINT_MAX, round(sp * 2) / 2))


def _same(key: str, a: Any, b: Any) -> bool:
    tol = TOLERANCE.get(key)
    if tol is not None:
        na, nb = _num(a), _num(b)
        return na is not None and nb is not None and abs(na - nb) < tol
    return a == b
