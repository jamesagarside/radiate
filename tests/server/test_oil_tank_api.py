"""The oil tank level from Home Assistant (`POST /api/v1/oil-tank`, radiate.core.tank)."""

from __future__ import annotations

import json
from dataclasses import replace

import pytest
from aiohttp.test_utils import TestClient, TestServer
from test_outdoor_api import H, Wall, codes, make

from radiate.config import ConfigError, parse_site
from radiate.core.tank import Tank, TankDay
from radiate.core.types import TankConfig
from radiate.server.app import create_app
from radiate.server.bridge import DemoSession, RequestError, handle
from radiate.server.store import Store

SOURCE = "sensor.oil_tank_litres"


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
    tank = {"capacity_l": 2500, "reserve_l": 100, "other_consumer": " Range cooker "}
    assert parse_site(minimal(tank=tank)).house.tank == TankConfig(2500, 100, None, "Range cooker")
    with pytest.raises(ConfigError) as err:
        parse_site(minimal(tank={"capacity_l": 500, "reserve_l": 500, "other_consumer": "x" * 41}))
    assert err.value.problems == [
        "tank.reserve_l: must be less than capacity_l",
        "tank.other_consumer: must be 40 characters or fewer",
    ]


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
    rt.cfg = replace(rt.cfg, tank=TankConfig(other_consumer="Range cooker"))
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
