"""The Home Assistant App: its start-up script, and the release its files point at."""

import importlib.util
import json
import os
import re
import signal
import socket
import subprocess
import sys
import threading
import time
import tomllib
from http.server import BaseHTTPRequestHandler
from pathlib import Path
from socketserver import TCPServer

import pytest
import yaml

ROOT = Path(__file__).resolve().parents[2]
APP = ROOT / "app" / "radiate"


@pytest.fixture
def run():
    spec = importlib.util.spec_from_file_location("radiate_app_run", APP / "run.py")
    module = importlib.util.module_from_spec(spec)
    spec.loader.exec_module(module)
    return module


def free_port() -> int:
    with socket.socket() as s:
        s.bind(("127.0.0.1", 0))
        return s.getsockname()[1]


def test_discovery_waits_until_the_server_listens(run, monkeypatch):
    """Home Assistant connects back as soon as it hears of the App, and drops the
    discovery if nothing answers."""
    port = free_port()
    monkeypatch.setattr(run, "PORT", port)
    monkeypatch.setattr(run, "POLL_S", 0.02)
    listening_at_announce = []

    def announce(token):
        with socket.socket() as s:
            listening_at_announce.append((token, s.connect_ex(("127.0.0.1", port)) == 0))

    monkeypatch.setattr(run, "announce", announce)
    waiter = threading.Thread(target=run.announce_when_listening, args=("t0ken",))
    waiter.start()
    time.sleep(0.2)
    assert listening_at_announce == []
    with socket.create_server(("127.0.0.1", port)):
        waiter.join(5)
    assert listening_at_announce == [("t0ken", True)]


def test_discovery_gives_up_on_a_server_that_never_listens(run, monkeypatch, capsys):
    monkeypatch.setattr(run, "PORT", free_port())
    monkeypatch.setattr(run, "POLL_S", 0.01)
    monkeypatch.setattr(run, "LISTEN_WITHIN_S", 0.05)
    monkeypatch.setattr(run, "announce", lambda token: pytest.fail("announced"))
    run.announce_when_listening("")
    assert "not announced" in capsys.readouterr().out


SERVER = """#!{python}
import json, os, socket, sys, time
time.sleep(0.5)
print(json.dumps([os.getpid(), sys.argv[1:], os.environ["RADIATE_TOKEN"]]), flush=True)
server = socket.create_server(("127.0.0.1", int(sys.argv[3])))
time.sleep(60)
"""


def children(pid: int) -> list[str]:
    """The process's children as `ps` shows them, zombies included."""
    out = subprocess.run(["ps", "-Ao", "ppid,stat,comm"], capture_output=True, text=True).stdout
    return [line for line in out.splitlines()[1:] if int(line.split()[0]) == pid]


def test_the_server_takes_over_the_process_and_is_then_announced(tmp_path):
    """Run for real with a stand-in `radiate` that takes half a second to listen: the server
    keeps the script's process, so the Supervisor's stop signal reaches it."""
    server_port, announced = free_port(), []

    class Supervisor(BaseHTTPRequestHandler):
        def do_POST(self):
            body = json.loads(self.rfile.read(int(self.headers["Content-Length"])))
            with socket.socket() as s:
                up = s.connect_ex(("127.0.0.1", server_port)) == 0
            announced.append((body["config"]["port"], body["config"]["token"], up))
            self.send_response(200)
            self.end_headers()

        def log_message(self, *args):
            pass

    supervisor = TCPServer(("127.0.0.1", 0), Supervisor)
    threading.Thread(target=supervisor.serve_forever, daemon=True).start()
    (tmp_path / "radiate").write_text(SERVER.format(python=sys.executable))
    (tmp_path / "radiate").chmod(0o755)
    (tmp_path / "options.json").write_text(json.dumps({"token": "t0ken"}))
    source = (APP / "run.py").read_text()
    for old, new in (
        ("PORT = 8099", f"PORT = {server_port}"),
        ("/data/options.json", str(tmp_path / "options.json")),
        ("http://supervisor/", f"http://127.0.0.1:{supervisor.server_address[1]}/"),
    ):
        assert old in source
        source = source.replace(old, new)
    script = tmp_path / "run.py"
    script.write_text(source)
    env = {**os.environ, "PATH": f"{tmp_path}:{os.environ['PATH']}", "SUPERVISOR_TOKEN": "s"}
    process = subprocess.Popen(
        [sys.executable, "-u", str(script)], env=env, stdout=subprocess.PIPE, text=True
    )
    try:
        pid, args, token = json.loads(process.stdout.readline())
        assert pid == process.pid and token == "t0ken"
        assert args == ["serve", "--port", str(server_port), "--demo", "--speed", "1"]
        deadline = time.monotonic() + 10
        while not announced and time.monotonic() < deadline:
            time.sleep(0.05)
        assert announced == [(server_port, "t0ken", True)]
        # The server never waits for the child that announced, so nothing may be left of it.
        # macOS forgets an ignored SIGCHLD on exec; the App only runs on Linux.
        if sys.platform == "linux":
            while children(process.pid) and time.monotonic() < deadline:
                time.sleep(0.05)
            assert children(process.pid) == []
        process.send_signal(signal.SIGTERM)
        assert process.wait(5) == -signal.SIGTERM
    finally:
        process.kill()
        process.wait(5)
        process.stdout.close()
        supervisor.shutdown()
        supervisor.server_close()


def test_the_app_installs_the_release_it_says_it_is():
    version = tomllib.loads((ROOT / "pyproject.toml").read_text())["project"]["version"]
    assert yaml.safe_load((APP / "config.yaml").read_text())["version"] == version
    build = yaml.safe_load((APP / "build.yaml").read_text())
    assert build["args"]["RADIATE_REF"] == f"v{version}"
    ref = re.search(r"^ARG RADIATE_REF=(\S+)$", (APP / "Dockerfile").read_text(), re.M)
    assert ref.group(1) == f"v{version}"
    assert f"## {version}\n" in (APP / "CHANGELOG.md").read_text()


def test_every_option_has_a_default_and_a_name():
    config = yaml.safe_load((APP / "config.yaml").read_text())
    names = yaml.safe_load((APP / "translations" / "en.yaml").read_text())["configuration"]
    assert set(config["options"]) == set(config["schema"]) == set(names)
    assert all(option["name"] and option["description"] for option in names.values())
