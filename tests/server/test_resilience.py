"""The control loop and its saves through failures, stalls and stops (spec 7, 8.1)."""

import asyncio
import os
import signal
import sqlite3
import time

import pytest
from aiohttp.test_utils import TestClient, TestServer

from radiate.cli import build_parser
from radiate.core.types import Reason
from radiate.server import runtime as runtime_mod
from radiate.server.app import create_app
from radiate.server.demo import DemoDriver
from radiate.server.runtime import Runtime
from radiate.server.store import Store
from radiate.sim.reference import house_config


def runtime(tmp_path=None, **kw) -> Runtime:
    store = Store(tmp_path / "r.db") if tmp_path is not None else None
    return Runtime(house_config(), DemoDriver(), store=store, **kw)


async def ticks(rt: Runtime, n: int) -> None:
    """Run the real loop until `n` ticks have been tried."""
    tried = 0
    step = rt.step

    async def counted():
        nonlocal tried
        tried += 1
        return await step()

    rt.step = counted
    task = asyncio.create_task(rt.run(0.0))
    async with asyncio.timeout(20):
        while tried <= n and not task.done():
            await asyncio.sleep(0)
    assert not task.done()  # the loop is still alive
    task.cancel()
    rt.step = step


def codes(rt: Runtime) -> set[str]:
    return {a["code"] for a in rt.describe()["alert_details"]}


async def test_a_failing_save_does_not_stop_the_ticks(tmp_path, monkeypatch):
    rt = runtime(tmp_path, save_every_s=0.0)
    applied = 0
    apply = rt.driver.apply

    async def counting(actions):
        nonlocal applied
        applied += 1
        await apply(actions)

    monkeypatch.setattr(rt.driver, "apply", counting)
    put = rt.store.put

    def locked(*a, **kw):
        raise sqlite3.OperationalError("database is locked")

    monkeypatch.setattr(rt.store, "put", locked)
    await rt.step()
    assert "server.save_failed" not in codes(rt)  # one failure is only logged
    await ticks(rt, 5)
    assert applied >= 6 and rt._tick_failures == 0
    assert "server.save_failed" in codes(rt)

    monkeypatch.setattr(rt.store, "put", put)
    await rt.step()
    await rt.step()
    assert "server.save_failed" not in codes(rt) and not rt._unsaved
    assert rt.store.get("engine") is not None


async def test_a_closed_day_that_could_not_be_saved_is_saved_later(tmp_path, monkeypatch):
    rt = runtime(tmp_path)
    add, fails = rt.daily.add, 2

    def flaky(summary):
        nonlocal fails
        if fails:
            fails -= 1
            raise sqlite3.OperationalError("disk full")
        add(summary)

    monkeypatch.setattr(rt.daily, "add", flaky)
    while rt.last_actions is None or rt.last_actions.day_summary is None:
        await rt.step()
    assert not rt.daily.days()
    await rt.step()
    await rt.step()
    assert len(rt.daily.days()) == 1


async def test_a_failing_tick_is_logged_and_the_loop_goes_on(monkeypatch, caplog):
    rt = runtime()
    await rt.step()
    snapshot = rt.driver.snapshot

    async def broken(*a, **kw):
        raise ValueError("bad reading")

    monkeypatch.setattr(rt.driver, "snapshot", broken)
    heard: asyncio.Queue = asyncio.Queue(maxsize=1)
    rt.listeners.append(heard)
    await ticks(rt, 4)
    assert "tick failed (1 in a row)" in caplog.text and "bad reading" in caplog.text
    assert "server.loop_failed" in codes(rt)
    # The web UI is told, though no tick finished.
    assert any(a["code"] == "server.loop_failed" for a in heard.get_nowait()["alert_details"])

    monkeypatch.setattr(rt.driver, "snapshot", snapshot)
    await ticks(rt, 2)
    assert "server.loop_failed" not in codes(rt) and rt._tick_failures == 0


async def test_the_loop_alert_shows_when_no_tick_has_ever_worked(monkeypatch):
    rt = runtime()

    async def broken(*a, **kw):
        raise OSError("no driver")

    monkeypatch.setattr(rt.driver, "snapshot", broken)
    await ticks(rt, 4)
    assert codes(rt) == {"server.loop_failed"}


async def test_health_is_503_once_the_loop_stalls(monkeypatch):
    rt = runtime()
    client = TestClient(TestServer(create_app(rt, token="secret")))
    await client.start_server()
    clock = [1000.0]
    monkeypatch.setattr(runtime_mod.time, "monotonic", lambda: clock[0])

    async def health():
        r = await client.get("/api/v1/health")  # no token: a probe has none
        return r.status, await r.json()

    try:
        assert await health() == (200, {"ok": True, "last_tick_age_s": None})
        rt._loop_started_at = 1000.0
        clock[0] += 299
        assert (await health())[0] == 200  # still starting
        clock[0] += 2
        assert await health() == (503, {"ok": False, "last_tick_age_s": None})
        await rt.step()
        clock[0] += 60
        assert await health() == (200, {"ok": True, "last_tick_age_s": 60.0})
        clock[0] += 241
        assert await health() == (503, {"ok": False, "last_tick_age_s": 301.0})
        rt._interval_s = 600.0  # a slow demo
        assert (await health())[0] == 200
    finally:
        monkeypatch.undo()
        await client.close()


async def test_stop_finishes_when_the_last_save_fails(tmp_path, monkeypatch, caplog):
    rt = runtime(tmp_path)
    rt.start(60.0)
    await asyncio.sleep(0)

    def locked(*a, **kw):
        raise sqlite3.OperationalError("database is locked")

    monkeypatch.setattr(rt.store, "put", locked)
    await rt.stop()
    assert "could not save the state on shutdown" in caplog.text
    assert rt.health()["ok"] is True  # stopped on purpose


async def test_stop_saves_though_a_background_task_had_died(tmp_path):
    rt = runtime(tmp_path, save_every_s=1e9)

    async def dies():
        raise RuntimeError("index")

    rt.start(60.0)
    rt._index_task = asyncio.create_task(dies())
    await asyncio.sleep(0.05)
    await rt.step()
    await rt.stop()
    saved = rt.store.get("engine")[0]["accounting"]
    assert saved["last_t"] == pytest.approx(0.0, abs=1.0)  # the last tick, not the first


async def test_burner_meter_memory_is_saved_and_restored(tmp_path):
    class Metered(DemoDriver):
        memory = None

        def meter_memory(self):
            return {"heating": {"proven": True}}

        def restore_meter_memory(self, data):
            self.memory = data

    store = Store(tmp_path / "r.db")
    Runtime(house_config(), Metered(), store=store).save()
    again = Metered()
    Runtime(house_config(), again, store=store).restore()
    assert again.memory == {"heating": {"proven": True}}


async def test_burner_starts_last_hour_is_in_the_state():
    rt = runtime()
    await rt.step()
    assert "burner_starts_last_hour" in rt.describe()["boiler"]


def test_the_state_is_saved_about_every_minute():
    assert runtime().save_every_s < 60.0


@pytest.mark.skipif(not hasattr(signal, "SIGTERM") or os.name == "nt", reason="needs SIGTERM")
def test_sigterm_saves_the_ledger(tmp_path, monkeypatch):
    """`radiate serve` stopped as a container is: nothing since the last save is lost."""
    import radiate.cli as cli

    made = {}

    async def start_live(site, session):
        rt = runtime(tmp_path, save_every_s=1e9)  # only the shutdown saves
        for _ in range(90):
            await rt.step()
        made["rt"] = rt
        asyncio.get_running_loop().call_later(0.3, os.kill, os.getpid(), signal.SIGTERM)
        return rt, None, []

    class Site:
        dry_run, auth, otlp = (
            True,
            cli._auth_config(build_parser().parse_args(["serve"]), None),
            None,
        )

    monkeypatch.setattr(cli, "_load", lambda *a: Site())
    monkeypatch.setattr(cli, "_start_live", start_live)
    monkeypatch.setattr(cli, "_settings_editor", lambda *a: None)
    monkeypatch.setattr(cli, "_start_otlp", lambda *a: None)
    # If the handler were missing, the test run must not be killed.
    missed = []
    old = signal.signal(
        signal.SIGTERM, lambda *a: missed.append(1) or signal.raise_signal(signal.SIGINT)
    )
    try:
        started = time.monotonic()
        cli._serve(build_parser().parse_args(["serve", "--config", "x.yaml", "--port", "0"]))
    finally:
        signal.signal(signal.SIGTERM, old)
    assert not missed and time.monotonic() - started < 10
    rt = made["rt"]
    store = Store(tmp_path / "r.db")
    saved = store.get("engine")[0]["accounting"]
    store.close()
    ledger = rt.state.ledger
    for name in ("burner_s", "relay_s", "unseen_s"):
        assert saved[name] == pytest.approx(getattr(ledger.today, name), abs=60)
    assert saved["day"] == ledger.today.day and ledger.today.relay_s + ledger.today.unseen_s > 0


def test_the_runtime_alerts_are_plain_text():
    for r in (runtime_mod.LOOP_FAILED, runtime_mod.SAVE_FAILED):
        assert isinstance(r, Reason) and not any(c.isdigit() for c in r.message)
