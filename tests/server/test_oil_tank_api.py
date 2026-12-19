"""The oil tank level from Home Assistant (`POST /api/v1/oil-tank`, radiate.core.tank)."""

from __future__ import annotations

import json
import time
from dataclasses import replace

import pytest
from aiohttp.test_utils import TestClient, TestServer
from test_outdoor_api import H, Wall, codes, make

from radiate.config import ConfigError, parse_site
from radiate.core.tank import Jump, Tank, TankDay
from radiate.core.tank_last import LastGood
from radiate.core.types import Appliance, TankConfig
from radiate.server.app import create_app
from radiate.server.bridge import DemoSession, RequestError, handle
from radiate.server.store import Store

SOURCE = "sensor.oil_tank_litres"
COOKER = Appliance("range_cooker", "Range cooker")


def minimal(**over) -> dict:
    return {
        "mqtt": {"host": "broker"},
        "schedules": {"default": "00:00/16 07:00/20 22:00/16"},
        "rooms": [{"id": "a", "trv": "trv_a", "sensor": "t_a"}],
        **over,
    }


def post(rt, litres, at=None, source=SOURCE):
    body = {"litres": litres, "source": source}
    if at is not None:
        body["measured_at"] = at
    return handle(rt, "POST", "oil-tank", body)


def test_readings_give_a_level_and_the_same_reading_is_not_taken_twice():
    rt = make()
    assert post(rt, 1034, "2026-11-18T05:00:00+00:00")["taken"] is True
    assert post(rt, 1034, "2026-11-18T05:00:00+00:00")["taken"] is False
    post(rt, 2212, "2026-11-18T05:30:00+00:00")
    reply = post(rt, 1056, "2026-11-18T05:45:00+00:00")
    tank = reply["oil_tank"]
    assert tank["level_litres"] == 1041  # 30 min of 1034 and 15 of 1056; 2212 is left out
    assert tank["reading_litres"] == 1056
    assert tank["readings"] == 3
    assert tank["source"] == SOURCE
    assert tank["measured_since"] == "2026-11-18T05:00+00:00"
    assert tank["burn_rate"]["status"] == "waiting"
    assert rt.describe()["oil_tank"] == tank


def test_null_forgets_the_readings():
    rt = make()
    for at in ("05:00", "05:10", "05:20"):
        post(rt, 1000, f"2026-11-18T{at}:00+00:00")
    reply = handle(rt, "POST", "oil-tank", {"litres": None})
    assert reply["oil_tank"]["level_litres"] is None
    assert reply["oil_tank"]["measured_since"] == "2026-11-18T05:00+00:00"


@pytest.mark.parametrize(
    ("body", "message"),
    [
        ({}, "litres is required"),
        ({"litres": "7"}, "must be a number or null"),
        ({"litres": True}, "must be a number or null"),
        ({"litres": -1}, "between 0 and 100000"),
        ({"litres": 5, "measured_at": "yesterday"}, "measured_at must be an ISO 8601"),
        ({"litres": 5, "source": "x" * 101}, "source must be text"),
    ],
)
def test_bad_requests(body, message):
    rt = make()
    with pytest.raises(RequestError) as err:
        handle(rt, "POST", "oil-tank", body)
    assert err.value.status == 400 and message in err.value.text
    assert rt.tank.readings == []


async def test_the_tank_survives_a_restart(tmp_path):
    wall = Wall()
    rt = make(store=Store(tmp_path / "radiate.db"), wall=wall)
    rt.restore()
    for at in ("05:00", "05:10", "05:20"):
        post(rt, 1000, f"2026-11-18T{at}:00+00:00")
    again = make(store=Store(tmp_path / "radiate.db"), wall=wall)
    again.restore()
    assert again.tank == rt.tank
    assert again.describe()["oil_tank"]["level_litres"] == 1000


async def test_a_closed_day_is_recorded_with_its_level(tmp_path):
    wall = Wall()
    rt = make(store=Store(tmp_path / "radiate.db"), wall=wall)
    rt.restore()
    await rt.step()
    for _ in range(18 * 4):  # from 06:00 to midnight
        post(rt, 1000)
        wall.t += 900
    wall.t += 60
    await rt.step()
    assert len(rt.tank.days) == 1
    assert rt.tank.days[0].level == 1000
    again = make(store=Store(tmp_path / "radiate.db"), wall=wall)
    again.restore()
    assert len(again.tank.days) == 1


def test_the_tank_section_is_parsed_and_checked():
    assert parse_site(minimal()).house.tank == TankConfig()
    tank = {"capacity_l": 2500, "reserve_l": 100, "appliances": [{"name": " Range cooker "}]}
    assert parse_site(minimal(tank=tank)).house.tank == TankConfig(2500, 100, None, (COOKER,))
    assert COOKER.efficiency == 0.6
    with pytest.raises(ConfigError) as err:
        parse_site(minimal(tank={"capacity_l": 500, "reserve_l": 500}))
    assert err.value.problems == ["tank.reserve_l: must be less than capacity_l"]


def kitchen(*appliances: dict, **tank) -> dict:
    room = {"id": "kitchen", "trv": "t_k", "sensor": "s_k", "heat_source": "continuous"}
    data = minimal(tank={"appliances": list(appliances), **tank})
    return {**data, "rooms": [*data["rooms"], room]}


def test_an_appliance_with_everything():
    cooker = {
        "id": "range_cooker",
        "name": "Range cooker",
        "kind": "range_cooker",
        "room": "kitchen",
        "rated_l_per_week": 40,
        "efficiency": 0.7,
    }
    cfg = parse_site(kitchen(cooker, price_per_litre=1.08, currency="EUR")).house.tank
    assert cfg.appliances == (
        Appliance("range_cooker", "Range cooker", "range_cooker", "kitchen", 40 / 7, 0.7),
    )
    assert (cfg.price_per_litre, cfg.currency) == (1.08, "EUR")
    assert cfg.rated_lpd == pytest.approx(5.71, abs=0.01)
    two = [{**cooker, "rated_l_per_week": 35}, {"name": "Oil stove", "rated_l_per_day": 2}]
    cfg = parse_site(kitchen(*two)).house.tank
    assert cfg.appliances[1].id == "oil_stove" and cfg.rated_lpd == 7
    assert cfg.appliance_names == "Range cooker and Oil stove"


@pytest.mark.parametrize(
    ("items", "problem"),
    [
        ([{"name": ""}], "tank.appliances[0].name: required, 40 characters or fewer"),
        ([{"name": "x" * 41}], "tank.appliances[0].name: required, 40 characters or fewer"),
        (
            [{"name": "A", "room": "a"}],
            "tank.appliances[0].room: must be a room with heat_source: continuous",
        ),
        ([{"name": "A", "kind": "aga"}], "tank.appliances[0].kind: must be range_cooker"),
        (
            [{"name": "A", "rated_l_per_day": 5, "rated_l_per_week": 35}],
            "tank.appliances[0].rated_l_per_day: give a rated draw a day or a week, not both",
        ),
        ([{"name": "A", "efficiency": 60}], "tank.appliances[0].efficiency: must be 0.1 to 1"),
        (
            [{"name": "A", "rated_l_per_day": 5}, {"name": "a", "rated_l_per_day": 5}],
            "tank.appliances[1].name: another appliance has this name",
        ),
        (
            [{"name": "A", "rated_l_per_day": 5}, {"name": "B"}],
            "tank.appliances[1].rated_l_per_week: required with two or more appliances: the "
            "tank only shows their total",
        ),
        ([{"name": "A", "colour": "red"}], "tank.appliances[0].colour: unknown key"),
    ],
)
def test_a_wrong_appliance_is_refused(items, problem):
    with pytest.raises(ConfigError) as err:
        parse_site(kitchen(*items))
    assert err.value.problems == [problem]


@pytest.mark.parametrize("bad", [{"price_per_litre": 0}, {"currency": "pounds"}])
def test_a_wrong_price_is_refused(bad):
    with pytest.raises(ConfigError):
        parse_site(minimal(tank=bad))


async def test_tank_alerts_show_and_naming_the_appliance_clears_them():
    rt = make()
    rt.cfg = replace(rt.cfg, boiler=replace(rt.cfg.boiler, nozzle_lph=1.6))
    await rt.step()
    assert not any(c.startswith("oil.") for c in codes(rt))
    # 7.6 L a day from the tank, 2 L of it the boiler's.
    rt.tank.days = [TankDay(i, 280 - 7.6 * i, 1.25, True) for i in range(16)]
    for _ in range(3):
        rt.wall.t += 900
        post(rt, 166)
    await rt.step()
    assert {c for c in codes(rt) if c.startswith("oil.")} == {"oil.low", "oil.accounting_mismatch"}
    assert rt.describe()["oil_tank"]["shares"]["other_litres_per_day"] == 5.6
    rt.cfg = replace(
        rt.cfg, tank=TankConfig(appliances=(Appliance("range_cooker", "Range cooker"),))
    )
    await rt.step()
    assert [c for c in codes(rt) if c.startswith("oil.")] == ["oil.low"]


@pytest.mark.parametrize("broken", ["days", "level", "alerts", "close"])
async def test_a_fault_in_the_tank_never_stops_a_tick(broken, monkeypatch, caplog):
    rt = make(store=Store(":memory:"))
    await rt.step()
    for _ in range(3):
        rt.wall.t += 900
        post(rt, 300)

    def fail(*_args, **_kw):
        raise ZeroDivisionError("bad days")

    if broken == "days":  # what a clock set back over midnight once saved
        rt.tank.days = [TankDay(5, 300.0 - i, 1.0, True) for i in range(6)]
    elif broken == "level":
        rt.tank.level = "full"
    elif broken == "alerts":
        monkeypatch.setattr(Tank, "alerts", fail)
    else:
        monkeypatch.setattr(Tank, "close_day", fail)
    before = rt.last_actions
    for _ in range(3):
        rt.wall.t += 8 * 3600  # past local midnight
        await rt.step()
    assert rt.last_actions is not before
    assert rt.describe()["oil_tank"]["burn_rate"]["status"]
    assert rt.state.ledger.history  # the day closed
    faults = [r for r in caplog.records if r.message.startswith("oil tank: could not")]
    assert len(faults) == (0 if broken == "days" else 1)  # logged once, not on every tick


async def test_the_tank_never_changes_what_radiate_does():
    """The same ticks with an empty, falling, alarming tank and with none decide the same."""
    plain, alarming = make(wall=Wall()), make(wall=Wall())
    alarming.tank.days = [TankDay(i, 300 - 20 * i, 1.0, True) for i in range(14)]
    for _ in range(30):
        for rt in (plain, alarming):
            rt.wall.t += 60
        post(alarming, 0)
        a, b = await plain.step(), await alarming.step()
        assert (a.heating_relay, a.store_relay, a.valves) == (
            b.heating_relay,
            b.store_relay,
            b.valves,
        )
    assert "oil.low" in codes(alarming)


async def test_http_route_needs_a_token_and_answers():
    rt = make()
    async with TestClient(TestServer(create_app(rt, token="secret"))) as c:
        assert (await c.post("/api/v1/oil-tank", json={"litres": 5})).status == 401
        resp = await c.post("/api/v1/oil-tank", json={"litres": 900}, headers=H)
        assert resp.status == 200
        assert (await resp.json())["oil_tank"]["reading_litres"] == 900
        state = await (await c.get("/api/v1/state", headers=H)).json()
        assert state["oil_tank"]["readings"] == 1


def test_the_browser_demo_accepts_a_reading():
    s = DemoSession()
    s.step(1)
    reply = json.loads(s.request("POST", "oil-tank", json.dumps({"litres": 1200})))
    assert reply["status"] == 200
    assert reply["body"]["oil_tank"]["reading_litres"] == 1200


# --- when the figures can't be worked out ----------------------------------------------


def broken(*_args, **_kw):
    raise ZeroDivisionError("bad days")


def oil(rt) -> dict[str, str]:
    found = rt.describe()["alert_details"]
    return {a["code"]: a["message"] for a in found if a["code"].startswith("oil.")}


async def tank_with(litres, path=None, wall=None):
    """A runtime whose tank has fallen by 7.6 L a day to `litres`."""
    rt = make(store=Store(path or ":memory:"), wall=wall or Wall())
    rt.restore()
    rt.cfg = replace(
        rt.cfg, tank=TankConfig(appliances=(Appliance("range_cooker", "Range cooker"),))
    )
    rt.tank.days = [TankDay(i, litres + 7.6 * (15 - i), 1.25, True) for i in range(16)]
    for _ in range(3):
        rt.wall.t += 900
        post(rt, litres)
    await rt.step()
    return rt


@pytest.mark.parametrize("where", ["view", "alerts"])
async def test_a_fault_keeps_the_low_oil_alert_and_the_last_figures(where, monkeypatch):
    rt = await tank_with(120)
    good = rt.describe()["oil_tank"]
    assert list(oil(rt)) == ["oil.low"] and not good["stale"] and not good["fault"]
    monkeypatch.setattr(Tank, where, broken)
    rt.wall.t += 60
    await rt.step()
    tank, alerts = rt.describe()["oil_tank"], oil(rt)
    assert list(alerts) == ["oil.fault", "oil.low"]
    assert alerts["oil.fault"] == (
        "Radiate can't work out the oil figures. The last known level was 120 L on "
        "18 November. Heating carries on as normal. Check the level at the tank, and "
        "Radiate's log for the cause"
    )
    assert tank["fault"] and tank["stale"]
    for key in ("level_litres", "days_left", "days_left_low", "measured_use", "source"):
        assert tank[key] == good[key]
    # Days left go on counting down, in the alert as well.
    rt.wall.t += 5 * 86400
    await rt.step()
    tank = rt.describe()["oil_tank"]
    assert tank["days_left"] == good["days_left"] - 5
    assert tank["age_s"] == good["age_s"] + 5 * 86400 + 60
    assert f"{tank['days_left_low']} to {tank['days_left_high']} days" in oil(rt)["oil.low"]


async def test_the_fault_alert_clears_when_the_figures_work_again(monkeypatch, caplog):
    rt = await tank_with(120)
    for _ in range(2):  # a fault that comes back is logged again
        with monkeypatch.context() as patch:
            patch.setattr(Tank, "use", broken)
            for _ in range(3):
                rt.wall.t += 60
                await rt.step()
            assert "oil.fault" in oil(rt)
        post(rt, 98)
        rt.wall.t += 60
        await rt.step()
        tank = rt.describe()["oil_tank"]
        assert list(oil(rt)) == ["oil.low"]
        assert not tank["fault"] and not tank["stale"]
        assert tank["reading_litres"] == 98
    faults = [r for r in caplog.records if r.message.startswith("oil tank: could not")]
    assert len(faults) == 2


async def test_low_oil_is_still_reported_when_it_runs_low_during_a_fault(monkeypatch):
    rt = await tank_with(220)
    assert not oil(rt)
    monkeypatch.setattr(Tank, "view", broken)
    await rt.step()
    assert list(oil(rt)) == ["oil.fault"]
    rt.wall.t += 12 * 86400
    await rt.step()
    assert list(oil(rt)) == ["oil.fault", "oil.low"]


async def test_a_suspected_leak_stays_up_through_a_fault(monkeypatch):
    rt = await tank_with(1000)
    rt.tank.drops = [Jump(rt.wall(), 1300.0, 1000.0)]
    await rt.step()
    before = oil(rt)
    assert list(before) == ["oil.sudden_drop"]
    monkeypatch.setattr(Tank, "view", broken)
    await rt.step()
    assert oil(rt)["oil.sudden_drop"] == before["oil.sudden_drop"]


async def test_the_last_figures_survive_a_restart_during_a_fault(tmp_path, monkeypatch):
    wall, path = Wall(), tmp_path / "radiate.db"
    rt = await tank_with(120, path, wall)
    good = rt.describe()["oil_tank"]
    monkeypatch.setattr(Tank, "view", broken)
    wall.t += 60
    await rt.step()
    again = make(store=Store(path), wall=wall)
    again.restore()
    await again.step()
    assert list(oil(again)) == ["oil.fault", "oil.low"]
    assert again.describe()["oil_tank"]["days_left"] == good["days_left"]


async def test_a_saved_tank_that_cannot_be_read_falls_back_to_the_last_good_one(tmp_path, caplog):
    wall, path = Wall(), tmp_path / "radiate.db"
    rt = await tank_with(120, path, wall)
    good = rt.describe()["oil_tank"]
    rt.store.put("oil_tank", {**rt.tank.dump(), "days": [["x"]]})
    again = make(store=Store(path), wall=wall)
    again.restore()
    again.cfg = rt.cfg
    await again.step()
    assert list(oil(again)) == ["oil.low"]
    assert again.describe()["oil_tank"] == good
    assert "saved state can't be read" in caplog.text


@pytest.mark.parametrize("saved", [None, 3, {}, {"at": "x"}, {"at": 1.0, "view": {}, "alerts": 0}])
async def test_unusable_last_figures_are_left_out(tmp_path, saved, monkeypatch):
    wall, path = Wall(), tmp_path / "radiate.db"
    rt = await tank_with(120, path, wall)
    rt.store.put("oil_tank_last", {"last": saved})
    monkeypatch.setattr(Tank, "alerts", broken)
    again = make(store=Store(path), wall=wall)
    again.restore()
    await again.step()
    assert oil(again) == {
        "oil.fault": "Radiate can't work out the oil figures. Heating carries on as normal. "
        "Check the level at the tank, and Radiate's log for the cause"
    }
    tank = again.describe()["oil_tank"]
    assert tank["level_litres"] is None and tank["stale"] and tank["fault"]


async def test_a_reading_that_cannot_be_taken_is_a_fault_until_one_is(monkeypatch):
    rt = await tank_with(1000)
    with monkeypatch.context() as patch:
        patch.setattr(Tank, "report", broken)
        reply = post(rt, 980)
        assert reply["taken"] is False and reply["oil_tank"]["level_litres"] == 1000
        await rt.step()
        assert list(oil(rt)) == ["oil.fault"]
        assert rt.describe()["oil_tank"]["stale"]
    rt.wall.t += 900
    assert post(rt, 980)["taken"]
    await rt.step()
    assert not oil(rt) and not rt.describe()["oil_tank"]["stale"]


async def test_a_tank_that_cannot_be_saved_is_a_fault_and_keeps_what_was(monkeypatch):
    rt = await tank_with(120)
    saved = rt.store.get("oil_tank")[0]
    monkeypatch.setattr(Tank, "dump", broken)
    rt.wall.t += 900
    assert post(rt, 120)["oil_tank"]["fault"]
    await rt.step()
    assert list(oil(rt)) == ["oil.fault", "oil.low"]
    assert rt.store.get("oil_tank")[0] == saved


async def test_a_day_that_cannot_be_recorded_is_a_fault_until_one_is(tmp_path, monkeypatch):
    wall, path = Wall(), tmp_path / "radiate.db"
    rt = await tank_with(1000, path, wall)
    with monkeypatch.context() as patch:
        patch.setattr(Tank, "close_day", broken)
        rt.wall.t += 24 * 3600
        await rt.step()
    post(rt, 1000)
    await rt.step()
    assert oil(rt)["oil.fault"].startswith("Radiate couldn't record the last day's oil use, so")
    tank = rt.describe()["oil_tank"]
    assert tank["fault"] and not tank["stale"]  # the level is live
    again = make(store=Store(path), wall=wall)
    again.restore()
    await again.step()
    assert "oil.fault" in oil(again)
    rt.wall.t += 24 * 3600
    post(rt, 1000)
    await rt.step()
    await rt.step()
    assert not oil(rt)


async def test_forgetting_the_sensor_ends_the_fault(monkeypatch):
    rt = await tank_with(120)
    monkeypatch.setattr(Tank, "view", broken)
    await rt.step()
    assert "oil.fault" in oil(rt)
    monkeypatch.undo()
    handle(rt, "POST", "oil-tank", {"litres": None})
    await rt.step()
    assert not oil(rt) and rt.describe()["oil_tank"]["level_litres"] is None


async def test_a_fault_changes_nothing_radiate_does(monkeypatch):
    plain, faulty = make(wall=Wall()), await tank_with(120)
    plain.wall.t = faulty.wall.t
    await plain.step()
    monkeypatch.setattr(Tank, "view", broken)
    for _ in range(30):
        for rt in (plain, faulty):
            rt.wall.t += 60
        a, b = await plain.step(), await faulty.step()
        assert (a.heating_relay, a.store_relay, a.valves) == (
            b.heating_relay,
            b.store_relay,
            b.valves,
        )
    assert list(oil(faulty)) == ["oil.fault", "oil.low"]


@pytest.mark.parametrize("at", [float("-inf"), float("inf"), float("nan")])
async def test_last_figures_without_a_real_time_are_left_out(at, tmp_path, monkeypatch):
    wall, path = Wall(), tmp_path / "radiate.db"
    rt = await tank_with(120, path, wall)
    kept = rt.store.get("oil_tank_last")[0]
    rt.store.put("oil_tank_last", {"last": {**kept["last"], "at": at}})
    monkeypatch.setattr(Tank, "alerts", broken)
    again = make(store=Store(path), wall=wall)
    again.restore()
    assert again.tank_last is None
    await again.step()
    assert list(oil(again)) == ["oil.fault"]


@pytest.mark.parametrize("what", ["view_at", "alerts_at"])
async def test_last_figures_that_fail_as_well_do_not_stop_a_tick(what, monkeypatch, caplog):
    rt = await tank_with(120)
    monkeypatch.setattr(Tank, "alerts", broken)
    monkeypatch.setattr(LastGood, what, broken)
    for _ in range(3):
        rt.wall.t += 60
        before = rt.last_actions
        await rt.step()
        assert rt.last_actions is not before
        assert rt.describe()["oil_tank"]["fault"]
    assert "oil.fault" in oil(rt)
    assert caplog.text.count("last good figures can't be used") == 1


async def test_a_save_with_100_000_days_restores_and_ticks_quickly(tmp_path):
    wall, path = Wall(), tmp_path / "radiate.db"
    rt = await tank_with(120, path, wall)
    dump = rt.tank.dump()
    days = [[i - 100_000, 500.0, 1.2, True, False, False] for i in range(100_000)] + dump["days"]
    rt.store.put("oil_tank", {**dump, "days": days})
    began = time.perf_counter()
    again = make(store=Store(path), wall=wall)
    again.restore()
    again.cfg = rt.cfg
    await again.step()
    assert time.perf_counter() - began < 5
    assert len(again.tank.days) == 120 and "oil.low" in oil(again)
