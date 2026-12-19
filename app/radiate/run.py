"""Entry point for the Radiate Home Assistant App.

Reads App options and becomes the Radiate server, so the Supervisor's stop signal reaches
it. A child process announces the App to the Radiate integration through Supervisor
discovery once the server listens. Standard library only.
"""

import json
import os
import signal
import socket
import time
import urllib.request

OPTIONS = "/data/options.json"
CONFIG_DIR = "/config"  # the App's own config folder (addon_config map)
DATA_DIR = "/data"  # persistent: engine state and the export queue
PORT = 8099
POLL_S = 1.0
LISTEN_WITHIN_S = 600.0  # a first start can wait for MQTT and replay history


def announce(token: str) -> None:
    sup = os.environ.get("SUPERVISOR_TOKEN")
    if not sup:
        return
    body = json.dumps(
        {
            "service": "radiate",
            "config": {"host": socket.gethostname(), "port": PORT, "token": token},
        }
    ).encode()
    req = urllib.request.Request(
        "http://supervisor/discovery",
        data=body,
        headers={"Authorization": f"Bearer {sup}", "Content-Type": "application/json"},
        method="POST",
    )
    try:
        urllib.request.urlopen(req, timeout=10).read()
    except OSError as err:
        print(f"Radiate: discovery announcement failed: {err}")


def announce_when_listening(token: str) -> None:
    """Announce the App once its server accepts connections. Home Assistant connects back
    as soon as it hears of the App, and drops the discovery if nothing answers."""
    give_up = time.monotonic() + LISTEN_WITHIN_S
    while time.monotonic() < give_up:
        with socket.socket() as s:
            s.settimeout(POLL_S)
            if s.connect_ex(("127.0.0.1", PORT)) == 0:
                break
        time.sleep(POLL_S)
    else:
        print("Radiate: the server isn't listening, so the App was not announced")
        return
    announce(token)


def supervisor_mqtt() -> dict:
    """MQTT broker details from the Supervisor (Mosquitto App), if available."""
    sup = os.environ.get("SUPERVISOR_TOKEN")
    if not sup:
        return {}
    req = urllib.request.Request(
        "http://supervisor/services/mqtt", headers={"Authorization": f"Bearer {sup}"}
    )
    try:
        data = json.load(urllib.request.urlopen(req, timeout=10)).get("data", {})
    except (OSError, ValueError) as err:
        print(f"Radiate: no MQTT service from the Supervisor: {err}")
        return {}
    return {
        "RADIATE_MQTT_HOST": str(data.get("host", "")),
        "RADIATE_MQTT_PORT": str(data.get("port", 1883)),
        "RADIATE_MQTT_USERNAME": str(data.get("username", "")),
        "RADIATE_MQTT_PASSWORD": str(data.get("password", "")),
    }


def main() -> None:
    opts = {}
    if os.path.exists(OPTIONS):
        with open(OPTIONS, encoding="utf-8") as f:
            opts = json.load(f)
    token = opts.get("token") or ""
    env = dict(os.environ, RADIATE_TOKEN=token)
    if opts.get("elastic_url"):
        env["RADIATE_ELASTIC_URL"] = opts["elastic_url"]
        env["RADIATE_ELASTIC_API_KEY"] = opts.get("elastic_api_key") or ""
    if opts.get("otlp_endpoint"):
        # The house file's export.otlp section, if it has one, wins over these.
        env["RADIATE_OTLP_ENDPOINT"] = opts["otlp_endpoint"]
        env["RADIATE_OTLP_API_KEY"] = opts.get("otlp_api_key") or ""
    args = ["radiate", "serve", "--port", str(PORT)]
    if opts.get("demo", True):
        args += ["--demo", "--speed", "1"]
    else:
        path = os.path.join(CONFIG_DIR, opts.get("config_file") or "radiate.yaml")
        if not os.path.exists(path):
            raise SystemExit(f"Radiate: {path} not found. Create it or turn demo back on.")
        env.update(supervisor_mqtt())
        args += ["--config", path, "--data-dir", DATA_DIR]
    # The server takes over this process and never waits for the child, which would stay as a
    # zombie. This lasts through exec: the system clears finished children away itself. The
    # server starts no processes of its own, whose exit codes this would hide.
    signal.signal(signal.SIGCHLD, signal.SIG_IGN)
    if os.fork() == 0:
        try:
            announce_when_listening(token)
        finally:
            os._exit(0)
    os.execvpe("radiate", args, env)


if __name__ == "__main__":
    main()
