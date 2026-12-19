"""Shelly Gen4 (2PM) boiler relay driver over local RPC (spec 5.5, 5.7).

- Channel `heating_switch` calls the boiler for central heating. Every command that
  turns it on also re-arms `toggle_after`, so the relay switches itself off if
  Radiate stops re-asserting it.
- Channel `store_switch` enables the hot-water store.
- Every minute Radiate writes its heartbeat to KVS key `radiate_hb` (unix seconds).
  The watchdog script (`shelly/radiate-watchdog.js`) takes over when it goes stale,
  using the fallback windows Radiate keeps in `radiate_heat` and `radiate_store`.
- `Switch.GetStatus` does not say when the relay last changed. Its `timer_started_at`
  is when the `toggle_after` timer was last armed, and both Radiate and the watchdog
  re-arm it every minute while heating, so it says nothing about when a burn began.
  On hand-back the core therefore takes a burn it did not start as starting now.

HTTP digest authentication (SHA-256) when the device has a password; user `admin`.
API reference: shelly-api-docs.shelly.cloud, gen2 Switch, KVS, Script, Authentication.
"""

from __future__ import annotations

import hashlib
import json
import logging
import math
import re
import secrets
import statistics
import time
from collections.abc import Callable, Sequence
from dataclasses import dataclass, field
from pathlib import Path
from typing import Any

from radiate.config import ShellyConfig, WeekSchedule
from radiate.config.household import Temperatures, UseLevel
from radiate.core.types import DAMP_FLOOR_C

LOG = logging.getLogger(__name__)

HEARTBEAT_KEY = "radiate_hb"
HEAT_KEY = "radiate_heat"
STORE_KEY = "radiate_store"
KVS_MAX_VALUE = 253
SCRIPT_NAME = "radiate-watchdog"
SCRIPT_CHUNK = 1024
_PKG_SCRIPT = Path(__file__).resolve().parents[1] / "shelly" / "radiate-watchdog.js"  # wheel
_REPO_SCRIPT = Path(__file__).resolve().parents[3] / "shelly" / "radiate-watchdog.js"
WATCHDOG_PATH = _PKG_SCRIPT if _PKG_SCRIPT.exists() else _REPO_SCRIPT
FALLBACK_LEAD_MIN = 60
MAX_WINDOWS = 4
FROST_C = 7.0  # a room held this low all day wants no fallback heat
# The watchdog script's own `HEATING` windows, used when the schedules give none.
DEFAULT_HEATING_WINDOWS = [[330, 510], [960, 1350]]
# A channel with this much relay-on time and no firing reading loses its proof, or, if it
# has none, is reported (`BurnerMeter.problem`), as is a firing level within this margin
# of the threshold: neither can be trusted to count the burner.
NO_FIRING_AFTER_S = 24 * 3600.0
MARGIN = 0.15
LEVEL_READINGS = 15  # readings the firing level is the median of
LEVEL_MIN = 5  # and the fewest it needs
METER_GAP_S = 300.0  # the most relay-on time one reading can add


class ShellyError(RuntimeError):
    pass


class ShellyAuthError(ShellyError):
    """The Shelly asked for a password Radiate doesn't have, or refused the one it has."""

    def __init__(self, message: str, missing: bool):
        super().__init__(message)
        self.missing = missing


# --- pure helpers ----------------------------------------------------------------------


def _parse_pairs(text: str) -> dict[str, str]:
    out = {}
    for m in re.finditer(r'(\w+)=(?:"([^"]*)"|([^",\s]*))', text):
        out[m.group(1).lower()] = m.group(2) if m.group(2) is not None else m.group(3)
    return out


def challenge(header: str) -> dict[str, str]:
    if not header.lower().startswith("digest "):
        raise ShellyError(f"unsupported authentication challenge: {header[:40]!r}")
    return _parse_pairs(header[7:])


def _sha256(text: str) -> str:
    return hashlib.sha256(text.encode()).hexdigest()


def digest_header(
    password: str,
    chal: dict[str, str],
    nc: int,
    cnonce: str,
    method: str = "POST",
    uri: str = "/rpc",
    username: str = "admin",
) -> str:
    """RFC 7616 `Authorization: Digest` value with SHA-256 and qop=auth."""
    algorithm = chal.get("algorithm", "SHA-256")
    if algorithm.upper() != "SHA-256":
        raise ShellyError(f"unsupported digest algorithm {algorithm}")
    realm, nonce = chal["realm"], chal["nonce"]
    ha1 = _sha256(f"{username}:{realm}:{password}")
    ha2 = _sha256(f"{method}:{uri}")
    ncs = f"{nc:08x}"
    response = _sha256(f"{ha1}:{nonce}:{ncs}:{cnonce}:auth:{ha2}")
    return (
        f'Digest username="{username}", realm="{realm}", nonce="{nonce}", uri="{uri}", '
        f'algorithm=SHA-256, qop=auth, nc={ncs}, cnonce="{cnonce}", response="{response}"'
    )


def chunks(code: str, size: int = SCRIPT_CHUNK) -> list[str]:
    return [code[i : i + size] for i in range(0, len(code), size)] or [""]


DEFAULT_UNUSED_C = Temperatures().unused_c  # the household's default unused temperature


def fallback_heating_windows(
    schedules: list[WeekSchedule],
    weekday: int,
    lead_min: int = FALLBACK_LEAD_MIN,
    frost_c: float = FROST_C,
    levels: Sequence[UseLevel | None] | None = None,
    unused_c: float = DEFAULT_UNUSED_C,
) -> list[list[int]]:
    """Daily windows for the watchdog's heating channel, from the room schedules.

    A window is any time some room wants more than its lowest setpoint of the day,
    started `lead_min` early because the fallback cannot do optimum start. Merged and
    capped at 4 windows so it fits a KVS value.

    A room held at one setpoint all day wants heat all day only if it is warm that day:
    its use level (`levels`, one per schedule, for `weekday`) is in use or occasional,
    as for room use. A room with no use level counts as warm only above the unused
    temperature and the damp floor. An unused room held at its unused temperature has
    nothing to heat for, so it must not hold the relay on all day.

    Never empty (fail warm, spec 7): with no window from the schedules, the watchdog's
    own default windows are returned, since the watchdog takes an empty list as
    "never heat". The caller passes the weeks for everyone at home, never the away
    weeks.
    """
    spans: list[list[int]] = []
    for i, week in enumerate(schedules):
        day = week.days[weekday % 7]
        low = min(sp for _, sp in day.transitions)
        if all(sp == low for _, sp in day.transitions):
            level = levels[i] if levels is not None else None
            if level is None:
                warm = low > max(frost_c, unused_c, DAMP_FLOOR_C)
            else:
                warm = level in (UseLevel.IN_USE, UseLevel.OCCASIONAL) and low > frost_c
            if warm:
                spans.append([0, 1440])
            continue
        bounds = [*day.transitions, (1440, low)]
        for (start, sp), (end, _) in zip(bounds, bounds[1:], strict=False):
            if sp > low:
                spans.append([max(0, start - lead_min), end])
    if not spans:
        return [list(w) for w in DEFAULT_HEATING_WINDOWS]
    spans.sort()
    merged: list[list[int]] = []
    for s in spans:
        if merged and s[0] <= merged[-1][1]:
            merged[-1][1] = max(merged[-1][1], s[1])
        else:
            merged.append(list(s))
    while len(merged) > MAX_WINDOWS:
        # Join the two windows with the shortest gap between them.
        gaps = [merged[i + 1][0] - merged[i][1] for i in range(len(merged) - 1)]
        i = gaps.index(min(gaps))
        merged[i : i + 2] = [[merged[i][0], merged[i + 1][1]]]
    return merged


def kvs_windows(windows: list[list[int]] | tuple) -> str:
    value = json.dumps([list(w) for w in windows], separators=(",", ":"))
    if len(value) > KVS_MAX_VALUE:
        raise ShellyError("schedule too long for a KVS value")
    return value


@dataclass(frozen=True, slots=True)
class SwitchStatus:
    output: bool
    apower: float | None = None
    timer_duration: float | None = None


@dataclass(slots=True)
class BurnerMeter:
    """Whether the burner fires, from one channel's power reading (`apower`).

    On the reference boiler the heating channel reads about 185 W while the burner
    fires, 52 to 60 W with the relay on and the burner held off by the boiler's own
    thermostat (the pump only), and 0 W with the relay off; the store channel reads
    about 125 W while the store burner runs and 0 W once the store is satisfied, relay
    on or not. So: firing at or above `threshold_w`, stopped below `threshold_w -
    hysteresis_w`, unchanged in between (a relight's single high reading or a dip).

    Only trusted once the channel has read at or above the threshold: where the relay
    switches a low-current demand line, the burner's load never passes through it and a
    low reading proves nothing. Until then, None. The proof is kept across restarts
    (`dump`, `restore`), so a restart does not count relay time as burner time until
    the burner next fires. It lapses after `NO_FIRING_AFTER_S` of relay-on time without
    a firing reading: the wiring might have changed, or one stray reading proved it.
    """

    threshold_w: float = 100.0
    hysteresis_w: float = 20.0
    proven: bool = False
    firing: bool = False
    # Proven and on, but the last reading had no power value. A relay that is off fires
    # nothing, so there is nothing to lose.
    lost: bool = False
    # Relay-on time read since the channel last showed firing, or since its proof lapsed.
    quiet_s: float = 0.0
    # The last readings at or near the threshold and above: their median is the level the
    # burner reads at while it fires, whether or not that is enough to count.
    high: list[float] = field(default_factory=list)

    def update(self, status: SwitchStatus | None, dt_s: float = 0.0) -> bool | None:
        """The burner as of this reading, or None when the channel is not metered.
        `dt_s`: the time since the reading before."""
        if status is None or status.apower is None:
            self.lost = self.proven and (status is None or status.output)
            return None
        self.lost = False
        if status.output:
            self.quiet_s += min(max(0.0, dt_s), METER_GAP_S)
        if status.apower >= self.threshold_w * (1 - MARGIN):
            self.high = [*self.high, status.apower][-LEVEL_READINGS:]
        if status.apower >= self.threshold_w:
            self.proven = self.firing = True
            self.quiet_s = 0.0
        elif self.proven and self.quiet_s >= NO_FIRING_AFTER_S:
            self.proven = self.firing = False
            self.quiet_s = 0.0
        elif not status.output or status.apower < self.threshold_w - self.hysteresis_w:
            self.firing = False
        return self.firing if self.proven else None

    @property
    def level_w(self) -> float | None:
        """What the channel reads while the burner fires, or None with too few readings."""
        return statistics.median(self.high) if len(self.high) >= LEVEL_MIN else None

    @property
    def problem(self) -> str | None:
        """Why this channel may not count firing properly: `level` (its firing level is
        within 15 % of the threshold), `no_firing` (unproven after 24 hours of relay-on
        time), or None."""
        level = self.level_w
        if level is not None and abs(level - self.threshold_w) <= MARGIN * self.threshold_w:
            return "level"
        unproven = not self.proven and self.quiet_s >= NO_FIRING_AFTER_S
        return "no_firing" if unproven else None

    def dump(self) -> dict[str, Any]:
        return {"proven": self.proven, "quiet_s": self.quiet_s, "high": list(self.high)}

    def restore(self, data: Any) -> None:
        """Take back what `dump` gave. Anything malformed is left as at a first start."""
        if not isinstance(data, dict):
            return
        self.proven = data.get("proven") is True
        quiet, high = data.get("quiet_s"), data.get("high")
        if _is_number(quiet) and quiet >= 0:
            self.quiet_s = float(quiet)
        if isinstance(high, list) and all(_is_number(v) for v in high):
            self.high = [float(v) for v in high][-LEVEL_READINGS:]


def _is_number(value: Any) -> bool:
    return isinstance(value, (int, float)) and not isinstance(value, bool) and math.isfinite(value)


@dataclass(frozen=True, slots=True)
class WatchdogStatus:
    installed: bool
    code_matches: bool = False
    enabled: bool = False
    running: bool = False
    script_id: int | None = None

    @property
    def ok(self) -> bool:
        return self.installed and self.code_matches and self.enabled and self.running


# --- RPC client --------------------------------------------------------------------------


class ShellyRpc:
    """JSON-RPC over HTTP POST /rpc, with digest auth when a password is set."""

    def __init__(self, host: str, password: str | None, session, timeout_s: float = 5.0):
        self.url = f"http://{host}/rpc"
        self.password = password
        self.session = session
        self.timeout_s = timeout_s
        self._chal: dict[str, str] | None = None
        self._nc = 0
        self._id = 0

    def _auth(self) -> dict[str, str]:
        if self._chal is None or not self.password:
            return {}
        self._nc += 1
        cnonce = secrets.token_hex(8)
        return {"Authorization": digest_header(self.password, self._chal, self._nc, cnonce)}

    async def call(self, method: str, params: dict[str, Any] | None = None) -> Any:
        self._id += 1
        body = {"id": self._id, "method": method}
        if params:
            body["params"] = params
        for attempt in range(2):
            async with self.session.post(
                self.url, json=body, headers=self._auth(), timeout=self.timeout_s
            ) as resp:
                if resp.status == 401:
                    if not self.password:
                        raise ShellyAuthError(
                            "Shelly requires a password (shelly.password)", missing=True
                        )
                    if attempt:
                        raise ShellyAuthError("Shelly rejected the password", missing=False)
                    self._chal = challenge(resp.headers.get("WWW-Authenticate", ""))
                    self._nc = 0
                    continue
                data = await resp.json(content_type=None)
                if resp.status >= 300 and not isinstance(data, dict):
                    raise ShellyError(f"{method}: HTTP {resp.status}")
                break
        if "error" in data:
            err = data["error"]
            raise ShellyError(f"{method}: {err.get('message', err)}")
        return data.get("result")


# --- boiler relay ------------------------------------------------------------------------


class ShellyBoiler:
    """The two boiler channels, heartbeat and watchdog on one Shelly."""

    def __init__(
        self,
        cfg: ShellyConfig,
        rpc: ShellyRpc,
        dry_run: bool = True,
        clock: Callable[[], float] = time.monotonic,
    ):
        self._clock = clock
        self._read_at: float | None = None  # the last successful read
        self.cfg = cfg
        self.rpc = rpc
        self.dry_run = dry_run
        self.heating: SwitchStatus | None = None
        self.store: SwitchStatus | None = None
        self.reachable = False
        # Why the last read failed on a password: "missing", "rejected" or None.
        self.auth_problem: str | None = None
        self.errors = 0
        # The burner firing on each channel, from its power reading (None: not metered).
        self.heating_burner: bool | None = None
        self.store_burner: bool | None = None
        self._meters = (
            (
                BurnerMeter(cfg.burner_threshold_w, cfg.burner_hysteresis_w),
                BurnerMeter(cfg.burner_threshold_w, cfg.burner_hysteresis_w),
            )
            if cfg.burner_metering
            else None
        )
        self._kvs_sent: dict[str, str] = {}
        self.intended: list[tuple[str, dict]] = []  # dry run: what would have been sent

    async def _write(self, method: str, params: dict[str, Any]) -> Any:
        if self.dry_run:
            self.intended.append((method, params))
            del self.intended[:-50]
            LOG.info("dry run: would call Shelly %s %s", method, params)
            return None
        return await self.rpc.call(method, params)

    async def refresh(self) -> None:
        try:
            h = await self.rpc.call("Switch.GetStatus", {"id": self.cfg.heating_switch})
            s = await self.rpc.call("Switch.GetStatus", {"id": self.cfg.store_switch})
        except Exception as err:
            self.reachable = False
            if isinstance(err, ShellyAuthError):
                self.auth_problem = "missing" if err.missing else "rejected"
            else:
                self.auth_problem = None
            self.heating_burner = self.store_burner = None
            self.errors += 1
            LOG.warning("Shelly %s unreachable: %r", self.cfg.host, err)
            return
        self.heating = _switch(h)
        self.store = _switch(s)
        self.reachable = True
        self.auth_problem = None
        now = self._clock()
        dt = 0.0 if self._read_at is None else now - self._read_at
        self._read_at = now
        if self._meters is not None:
            self.heating_burner = self._meters[0].update(self.heating, dt)
            self.store_burner = self._meters[1].update(self.store, dt)

    # --- burner metering --------------------------------------------------------------

    @property
    def meter_lost(self) -> bool:
        """A channel that is on, and has shown the burner firing, gave no power reading."""
        return self._meters is not None and any(m.lost for m in self._meters)

    def _channels(self) -> tuple[tuple[str, int], tuple[str, int]]:
        return (("heating", self.cfg.heating_switch), ("store", self.cfg.store_switch))

    def _meter_key(self, switch: int) -> list[Any]:
        """What a channel's proof holds for: this channel on this relay, judged by these
        thresholds. A change to any of them starts the proof again."""
        c = self.cfg
        return [c.host, switch, c.burner_threshold_w, c.burner_hysteresis_w]

    def meter_memory(self) -> dict[str, Any]:
        """What the meters have learned of each channel, for the runtime to save."""
        if self._meters is None:
            return {}
        return {
            name: {"key": self._meter_key(switch), **meter.dump()}
            for (name, switch), meter in zip(self._channels(), self._meters, strict=True)
        }

    def restore_meter_memory(self, data: Any) -> None:
        """Take back `meter_memory`, channel by channel, where the relay, the channel and
        the thresholds are still the same."""
        if self._meters is None or not isinstance(data, dict):
            return
        for (name, switch), meter in zip(self._channels(), self._meters, strict=True):
            saved = data.get(name)
            if isinstance(saved, dict) and saved.get("key") == self._meter_key(switch):
                meter.restore(saved)

    def metering_problems(self) -> list[str]:
        """What to tell a person about a channel that may not count firing properly."""
        if self._meters is None:
            return []
        out = []
        for (name, _), meter in zip(self._channels(), self._meters, strict=True):
            label = {"heating": "Heating", "store": "Hot water"}[name]
            problem = meter.problem
            if problem == "level":
                out.append(
                    f"{label} burner metering is marginal: the channel reads close to the "
                    f"{meter.threshold_w:g} W that counts as firing. Check Firing above in "
                    "Settings, Boiler relay"
                )
            elif problem == "no_firing":
                out.append(
                    f"{label} burner metering has seen no firing in 24 hours of relay time, so "
                    "its oil may not be counted. Check Firing above in Settings, Boiler "
                    "relay, or turn burner metering off if the relay doesn't carry the "
                    "boiler's power"
                )
        return out

    def _metering_view(self) -> dict[str, Any] | None:
        if self._meters is None:
            return None
        return {
            name: {
                "proven": meter.proven,
                "level_w": round(meter.level_w, 1) if meter.level_w is not None else None,
                "threshold_w": meter.threshold_w,
                "relay_h_without_firing": round(meter.quiet_s / 3600, 1),
                "problem": meter.problem,
            }
            for (name, _), meter in zip(self._channels(), self._meters, strict=True)
        }

    async def command(
        self, heating: bool, store: bool, unix_now: int, heartbeat: bool = True
    ) -> None:
        """Assert both channels and the heartbeat. Called once per control tick.

        `heartbeat=False` sets the channels only, for the last command before the
        boiler is handed to the watchdog.
        """
        try:
            params: dict[str, Any] = {"id": self.cfg.heating_switch, "on": heating}
            if heating:
                params["toggle_after"] = int(self.cfg.auto_off_s)
            await self._write("Switch.Set", params)
            if self.store is None or self.store.output != store:
                await self._write("Switch.Set", {"id": self.cfg.store_switch, "on": store})
            if heartbeat:
                await self._write("KVS.Set", {"key": HEARTBEAT_KEY, "value": int(unix_now)})
        except Exception as err:
            self.errors += 1
            LOG.warning("Shelly command failed: %s", err)

    async def push_fallback(self, heat: list[list[int]], store: list[list[int]] | tuple) -> None:
        """Keep the watchdog's fallback windows current (written only when changed)."""
        for key, windows in ((HEAT_KEY, heat), (STORE_KEY, store)):
            value = kvs_windows(windows)
            if self._kvs_sent.get(key) == value:
                continue
            try:
                await self._write("KVS.Set", {"key": key, "value": value})
                self._kvs_sent[key] = value
            except Exception as err:
                self.errors += 1
                LOG.warning("Shelly KVS.Set %s failed: %s", key, err)

    # --- watchdog script ------------------------------------------------------------

    async def watchdog_status(self, code: str) -> WatchdogStatus:
        listing = await self.rpc.call("Script.List")
        script = next((s for s in listing.get("scripts", []) if s["name"] == SCRIPT_NAME), None)
        if script is None:
            return WatchdogStatus(installed=False)
        sid = script["id"]
        installed = await self._read_code(sid)
        status = await self.rpc.call("Script.GetStatus", {"id": sid})
        return WatchdogStatus(
            installed=True,
            code_matches=installed == code,
            enabled=bool(script.get("enable")),
            running=bool(status.get("running")),
            script_id=sid,
        )

    async def _read_code(self, sid: int) -> str:
        out, offset = [], 0
        while True:
            part = await self.rpc.call(
                "Script.GetCode", {"id": sid, "offset": offset, "len": SCRIPT_CHUNK}
            )
            data = part.get("data", "")
            out.append(data)
            offset += len(data.encode())
            if not part.get("left") or not data:
                return "".join(out)

    async def install_watchdog(self, code: str) -> WatchdogStatus:
        """Create or update the watchdog script, enable it on boot and start it.

        Always writes, even in dry run: the caller asks for this explicitly.
        """
        current = await self.watchdog_status(code)
        sid = current.script_id
        if sid is None:
            sid = (await self.rpc.call("Script.Create", {"name": SCRIPT_NAME}))["id"]
        if not current.code_matches:
            if current.running:
                await self.rpc.call("Script.Stop", {"id": sid})
            for i, part in enumerate(chunks(code)):
                await self.rpc.call("Script.PutCode", {"id": sid, "code": part, "append": i > 0})
        if not current.enabled:
            await self.rpc.call("Script.SetConfig", {"id": sid, "config": {"enable": True}})
        status = await self.rpc.call("Script.GetStatus", {"id": sid})
        if not status.get("running"):
            await self.rpc.call("Script.Start", {"id": sid})
        return await self.watchdog_status(code)

    def telemetry(self) -> dict:
        return {
            "shelly_reachable": self.reachable,
            "heating_output": self.heating.output if self.heating else None,
            "heating_power_w": self.heating.apower if self.heating else None,
            "store_output": self.store.output if self.store else None,
            "store_power_w": self.store.apower if self.store else None,
            # The burner firing, from the power reading (None: not metered).
            "heating_burner": self.heating_burner,
            "store_burner": self.store_burner,
            # How well each channel's power reading shows the burner (None: turned off).
            "burner_metering": self._metering_view(),
            "shelly_errors": self.errors,
        }


def _switch(data: dict) -> SwitchStatus:
    ap = data.get("apower")
    td = data.get("timer_duration")
    return SwitchStatus(
        output=bool(data.get("output")),
        apower=float(ap) if isinstance(ap, (int, float)) else None,
        timer_duration=float(td) if isinstance(td, (int, float)) else None,
    )


def watchdog_code() -> str:
    return WATCHDOG_PATH.read_text(encoding="utf-8")
