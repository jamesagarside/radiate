"""The range cooker's switch, the oil price and the costs (`oil` in `GET /api/v1/state`,
`POST /api/v1/appliances/{id}`, `POST /api/v1/oil-price`, radiate.core.oil)."""

from __future__ import annotations

import json
import re
from dataclasses import replace
from datetime import datetime
from pathlib import Path

import pytest
from aiohttp.test_utils import TestClient, TestServer
from test_outdoor_api import TZ, H, Wall, codes, make

from radiate.core import oil as oil_module
from radiate.core import tank as tank_module
from radiate.core.accounting import DayTotals, Ledger
from radiate.core.oil import Costs
from radiate.core.tank import Tank, TankDay
from radiate.core.types import Appliance, TankConfig
from radiate.server import runtime as runtime_module
from radiate.server.app import create_app
from radiate.server.bridge import RequestError, handle
from radiate.server.store import Store

SAVED = Path(__file__).parent / "fixtures" / "oil"
COOKER = Appliance("range_cooker", "Range cooker")
NOZZLE = 1.64


def a_day(label: int, heating_h: float = 0.8, water_h: float = 0.42) -> dict:
    totals = DayTotals(
        label,
        burner_s=heating_h * 3600,
        firing_s=heating_h * 3600,
        metered_s=86000.0,
        store_firing_s=water_h * 3600,
    )
    return Ledger(today=totals).summary(NOZZLE)


def house(store=None, wall=None, **tank):
    rt = make(store=store or Store(":memory:"), wall=wall or Wall())
    cfg = TankConfig(**{"appliances": (COOKER,), "price_per_litre": 1.08, **tank})
    rt.cfg = replace(rt.cfg, tank=cfg, boiler=replace(rt.cfg.boiler, nozzle_lph=NOZZLE))
    return rt


async def settled(path=":memory:", days: int = 17, use: float = 7.6, **tank):
    """A house on 18 November that has measured its tank since the 1st."""
    wall = Wall()
    rt = house(Store(path), wall, **tank)
    rt.restore()
    first = datetime(2026, 11, 18, tzinfo=TZ).toordinal() - days
    for i in range(days):
        level = 1100 - use * i
        s = a_day(first + i)
        rt.daily.add(s)
        rt.state.ledger.history = [*rt.state.ledger.history, s][-7:]
        hours = s["burner_hours_total"]
        rt.tank.days.append(TankDay(first + i, level, hours, True))
    open_day = DayTotals(first + days, metered_s=6 * 3600.0)
    rt.state.ledger.today, rt.state.ledger.started = open_day, True
    rt.tank.level = 1100 - use * days
    rt.tank.level_at, rt.tank.first_at = wall.t, wall.t - days * 86400
    rt.tank.follow(1.0, NOZZLE, wall.t)
    rt.tank.learn_draw(rt.cfg.tank)
    rt._start_costs()
    rt._save_tank()
    await rt.step()
    return rt


def alert(rt, code: str) -> str | None:
    found = rt.describe()["alert_details"]
    return next((a["message"] for a in found if a["code"] == code), None)


# --- the figures ---------------------------------------------------------------------------


async def test_state_gives_costs_for_each_appliance():
    rt = await settled()
    oil = rt.describe()["oil"]
    assert oil["price"] == {
        "per_litre": 1.08,
        "currency": "GBP",
        "source": "config",
        "at": None,
        "stale": False,
        "unlikely": False,
    }
    (cooker,) = oil["appliances"]
    assert cooker["name"] == "Range cooker" and cooker["basis"] == "measured"
    assert cooker["litres_per_day"] == pytest.approx(5.6, abs=0.05)
    assert oil["month"]["from"] == "2026-11-01"
    assert (oil["month"]["days"], oil["month"]["days_missing"]) == (17, 0)
    assert oil["month"]["tank"]["litres"] == pytest.approx(7.6 * 17.25, abs=1.5)
    # 06:00: the cooker has had a quarter of a day, and the boiler has not been seen to burn.
    assert oil["today"]["appliances"]["range_cooker"]["litres"] == pytest.approx(1.4, abs=0.02)
    assert oil["today"]["tank"]["litres"] == pytest.approx(1.4, abs=0.02)
    day = oil["yesterday"]
    assert day["boiler"]["heating"]["litres"] == 1.31
    assert day["tank"]["cost"] == pytest.approx(
        day["boiler"]["cost"] + day["appliances"]["range_cooker"]["cost"]
    )
    kept = rt.daily.days()[-1]["oil"]
    assert {"day": rt.daily.days()[-1]["day"], **kept} == day
    assert oil["today"]["day"] == day["day"] + 1


async def test_the_house_lists_its_appliances():
    rt = house(appliances=(replace(COOKER, room="kitchen"),))
    assert rt.house()["appliances"] == [
        {
            "id": "range_cooker",
            "name": "Range cooker",
            "kind": "range_cooker",
            "room_id": "kitchen",
        }
    ]
    assert make().house()["appliances"] == []


async def test_costs_without_a_tank_sensor_are_the_boilers_and_the_rated_draw():
    rt = house(appliances=(replace(COOKER, rated_lpd=5.6),))
    await rt.step()
    oil = rt.describe()["oil"]
    assert oil["appliances"][0]["basis"] == "rated"
    assert oil["today"]["appliances"]["range_cooker"]["litres"] == 1.4


async def test_a_closed_day_joins_the_month_and_the_history():
    rt = await settled()
    before = rt.describe()["oil"]["month"]["days"]
    rt.wall.t += 18 * 3600 + 60
    await rt.step()
    oil = rt.describe()["oil"]
    assert oil["month"]["days"] + oil["month"]["days_missing"] == before + 1
    assert rt.store.get("oil_costs")[0]["days"]


# --- the switch ----------------------------------------------------------------------------


async def test_turning_the_cooker_off_moves_days_left_at_once(tmp_path):
    rt = await settled(tmp_path / "a.db")
    before = rt.describe()["oil_tank"]
    reply = handle(rt, "POST", "appliances/range_cooker", {"on": False})
    assert reply["ok"] is True and reply["appliance"]["on"] is False
    assert reply["appliance"]["switched_at"] == "2026-11-18T06:00+00:00"
    after = rt.describe()["oil_tank"]
    assert before["use_rate"] == "measured" and after["use_rate"] == "expected"
    assert after["days_left"] == pytest.approx(before["days_left_boiler_only"], rel=0.02)
    assert after["days_left"] > 3 * before["days_left"]
    # It stays off over a restart.
    again = house(Store(tmp_path / "a.db"), rt.wall)
    again.restore()
    assert again.describe()["oil"]["appliances"][0]["on"] is False
    assert again.describe()["oil_tank"]["days_left"] == after["days_left"]
    handle(again, "POST", "appliances/range_cooker", {"on": True})
    assert again.describe()["oil_tank"]["use_rate"] == "measured"  # nothing was missed


@pytest.mark.parametrize(
    ("path", "body", "status"),
    [
        ("appliances/oven", {"on": False}, 404),
        ("appliances/range_cooker", {}, 400),
        ("appliances/range_cooker", {"on": "off"}, 400),
        ("appliances/range_cooker", {"on": 0}, 400),
    ],
)
async def test_bad_switches(path, body, status):
    rt = await settled()
    with pytest.raises(RequestError) as err:
        handle(rt, "POST", path, body)
    assert err.value.status == status
    assert rt.describe()["oil"]["appliances"][0]["on"] is True


# --- the price ------------------------------------------------------------------------------


async def test_home_assistants_price_is_used_until_it_is_taken_back(tmp_path):
    rt = await settled(tmp_path / "a.db")
    body = {
        "price_per_litre": 0.9,
        "currency": "EUR",
        "source": "input_number.oil_price_per_litre",
    }
    price = handle(rt, "POST", "oil-price", body)["price"]
    assert price["per_litre"] == 0.9 and price["source"] == "home_assistant"
    again = house(Store(tmp_path / "a.db"), rt.wall)
    again.restore()
    oil = again.describe()["oil"]
    assert oil["price"] == price and oil["price"]["currency"] == "EUR"
    assert oil["yesterday"]["boiler"]["heating"]["cost"] == round(1.31 * 1.08, 2)  # as it was
    assert oil["today"]["tank"]["cost"] == round(oil["today"]["tank"]["litres"] * 0.9, 2)
    handle(again, "POST", "oil-price", {"price_per_litre": None})
    assert again.describe()["oil"]["price"]["source"] == "config"


async def test_a_price_home_assistant_stops_sending_gives_way_to_the_configured_one():
    rt = await settled()
    handle(rt, "POST", "oil-price", {"price_per_litre": 0.9, "source": "input_number.oil"})
    rt.wall.t += 86400 + 60
    await rt.step()
    price = rt.describe()["oil"]["price"]
    assert (price["per_litre"], price["source"], price["stale"]) == (1.08, "config", True)
    assert price["at"] == "2026-11-18T06:00+00:00"
    handle(rt, "POST", "oil-price", {"price_per_litre": 0.9})
    assert rt.describe()["oil"]["price"]["source"] == "home_assistant"


async def test_a_price_in_pence_is_logged_once(caplog):
    rt = await settled()
    for _ in range(3):
        price = handle(rt, "POST", "oil-price", {"price_per_litre": 58.4, "currency": "GBP"})
    assert price["price"]["unlikely"] is True
    said = [r for r in caplog.records if "oil price" in r.getMessage()]
    assert len(said) == 1 and said[0].levelname == "WARNING"
    assert "58.4 GBP" in said[0].getMessage() and "pence" in said[0].getMessage()


async def test_the_currency_defaults_to_the_configured_one():
    rt = await settled(currency="EUR")
    assert handle(rt, "POST", "oil-price", {"price_per_litre": 1})["price"]["currency"] == "EUR"


@pytest.mark.parametrize(
    "body",
    [
        {},
        {"price_per_litre": "1.08"},
        {"price_per_litre": True},
        {"price_per_litre": 0},
        {"price_per_litre": -1},
        {"price_per_litre": 1e9},
        {"price_per_litre": float("nan")},
        {"price_per_litre": 1, "currency": "pounds"},
        {"price_per_litre": 1, "currency": 5},
        {"price_per_litre": 1, "source": "x" * 101},
    ],
)
async def test_bad_prices(body):
    rt = await settled()
    with pytest.raises(RequestError) as err:
        handle(rt, "POST", "oil-price", body)
    assert err.value.status == 400
    assert rt.describe()["oil"]["price"]["per_litre"] == 1.08


async def test_the_routes_over_http():
    rt = await settled()
    async with TestClient(TestServer(create_app(rt, token="secret"))) as c:
        for path, body in (
            ("appliances/range_cooker", {"on": False}),
            ("oil-price", {"price_per_litre": 1.2}),
        ):
            assert (await c.post(f"/api/v1/{path}", json=body)).status == 401
            resp = await c.post(f"/api/v1/{path}", json=body, headers=H)
            assert resp.status == 200, await resp.text()
        state = await (await c.get("/api/v1/state", headers=H)).json()
        assert state["oil"]["appliances"][0]["on"] is False
        assert state["oil"]["price"]["per_litre"] == 1.2


# --- the tick is never touched ---------------------------------------------------------------


def broken(*_args, **_kw):
    raise ZeroDivisionError("bad costs")


@pytest.mark.parametrize(
    ("where", "what"),
    [
        (oil_module, "figures"),
        (Costs, "close"),
        (Costs, "settle"),
        (Costs, "splits"),
        (oil_module.Switches, "weight"),
        (oil_module.Switches, "share"),
        (Tank, "follow"),
        (Tank, "normal"),
        (Tank, "learn_draw"),
        (tank_module, "mean_over"),
    ],
)
async def test_a_fault_in_the_costs_changes_no_heating_decision(where, what, monkeypatch, caplog):
    """The same ticks, over midnight, with the figures working and broken."""

    async def ticks(rt) -> list:
        done = []
        for i in range(40):
            rt.wall.t += 1800 if i % 2 else 2700
            a = await rt.step()
            done.append((a.heating_relay, a.store_relay, a.valves))
            assert rt.describe()["oil"]["month"] is not None
            done.append(alert(rt, "oil.fault") is not None)
        return done

    plain, faulty = await settled(), await settled()
    good = await ticks(plain)
    monkeypatch.setattr(where, what, broken)
    if hasattr(runtime_module, what):
        monkeypatch.setattr(runtime_module, what, broken)
    bad = await ticks(faulty)
    assert bad[::2] == good[::2]
    assert not any(good[1::2]) and any(bad[1::2])
    assert faulty.state.ledger.history[-1] == plain.state.ledger.history[-1]  # the day closed
    assert caplog.text.count("Traceback") <= 4  # logged once each, not on every tick


async def test_a_fault_in_the_costs_is_told_apart_and_ends(monkeypatch):
    rt = await settled()
    with monkeypatch.context() as m:
        m.setattr("radiate.server.runtime.figures", broken)
        await rt.step()
        assert alert(rt, "oil.fault") == (
            "Radiate can't work out the oil costs. Heating carries on as normal. Check "
            "Radiate's log for the cause"
        )
        state = rt.describe()
        assert state["oil_tank"]["days_left"] is not None and not state["oil_tank"]["stale"]
        assert state["oil"]["today"]["day"] is None
        assert state["oil"]["today"]["tank"] == {"litres": None, "cost": None, "kwh": None}
        assert state["oil"]["appliances"][0]["on"] is True
    await rt.step()
    assert alert(rt, "oil.fault") is None


# --- saved state -----------------------------------------------------------------------------


def upgraded(name: str, tmp_path, **tank):
    """A house that starts on what an earlier version saved on 18 December."""
    data = json.loads((SAVED / name).read_text())
    store = Store(tmp_path / "radiate.db")
    for key in ("oil_tank", "oil_tank_last", "daily_history", "runtime"):
        if data[key] is not None:
            store.put(key, data[key], wall=data["wall"])
    rt = house(store, Wall(data["wall"]), **tank)
    rt.restore()
    return rt, data["truth"]


@pytest.mark.parametrize("name", ["saved_by_1_2.json", "saved_by_tank_v2.json"])
@pytest.mark.parametrize("named", [True, False])
async def test_an_upgrade_fills_the_month_from_what_was_saved(name, named, tmp_path):
    rt, truth = upgraded(name, tmp_path, **({} if named else {"appliances": ()}))
    if not named:  # the cooker is named in Settings after the upgrade
        rt.cfg = replace(rt.cfg, tank=replace(rt.cfg.tank, appliances=(COOKER,)))
    await rt.step()
    month = rt.describe()["oil"]["month"]
    by_day = {d: (litres, boiler) for d, litres, boiler in truth}
    used = by_day["2026-11-30"][0] - by_day["2026-12-18"][0]
    boiler = sum(b for d, (_, b) in by_day.items() if d.startswith("2026-12"))
    assert (month["from"], month["days"], month["days_missing"]) == ("2026-12-01", 18, 0)
    assert month["tank"]["litres"] == pytest.approx(used, abs=22.2)
    assert month["boiler"]["litres"] == pytest.approx(boiler, abs=0.3)
    assert month["tank"]["cost"] == pytest.approx(month["tank"]["litres"] * 1.08, abs=0.1)
    assert month["unexplained"] is None
    tank = rt.describe()["oil_tank"]
    assert tank["use_rate"] == "measured" and not tank["fault"]
    assert tank["days_left_boiler_only"] > 2 * tank["days_left"]


async def test_days_that_were_not_saved_are_counted_as_missing(tmp_path):
    data = json.loads((SAVED / "saved_by_tank_v2.json").read_text())
    store = Store(tmp_path / "radiate.db")
    days = data["daily_history"]["days"]
    data["daily_history"]["days"] = [*days[:14], *days[17:]]
    for key in ("oil_tank", "daily_history"):
        store.put(key, data[key], wall=data["wall"])
    rt = house(store, Wall(data["wall"]))
    rt.restore()
    month = rt.describe()["oil"]["month"]
    assert (month["days"], month["days_missing"]) == (15, 3)


async def test_the_first_price_after_an_upgrade_prices_the_month(tmp_path):
    rt, _ = upgraded("saved_by_1_2.json", tmp_path, price_per_litre=None)
    assert rt.describe()["oil"]["month"]["tank"]["cost"] is None
    handle(rt, "POST", "oil-price", {"price_per_litre": 1.08})
    month = rt.describe()["oil"]["month"]["tank"]
    assert month["cost"] == pytest.approx(month["litres"] * 1.08, abs=0.1)


@pytest.mark.parametrize("saved", [None, 3, {}, {"version": 1, "days": [[1]]}, {"version": 9}])
async def test_unusable_costs_are_filled_in_again(saved, tmp_path):
    rt, _ = upgraded("saved_by_tank_v2.json", tmp_path)
    rt.store.put("oil_costs", saved)
    again = house(Store(tmp_path / "radiate.db"), rt.wall)
    again.restore()
    assert again.describe()["oil"]["month"]["days"] == 18


async def test_both_saved_tanks_unreadable_is_a_fault_until_there_is_a_rate(tmp_path):
    rt, _ = upgraded("saved_by_tank_v2.json", tmp_path)
    rt.store.put("oil_tank", {"days": [["x"]], "first_at": 1.0})
    rt.store.put("oil_tank_last", {"last": {"at": "x"}})
    wall = rt.wall
    for _ in range(2):  # and over another restart
        rt = house(Store(tmp_path / "radiate.db"), wall)
        rt.restore()
        await rt.step()
        text = alert(rt, "oil.fault")
        assert text is not None and text.startswith("Radiate's saved oil records can't be read")
        assert rt.describe()["oil_tank"]["fault"] is True
    last = rt.daily.days()[-1]["day"]
    rt.report_oil_tank(820.0, None, "sensor.oil")
    rt.tank.days = [TankDay(last - 9 + i, 900 - 7.6 * i, 1.2, True) for i in range(10)]
    await rt.step()
    assert alert(rt, "oil.fault") is None


async def test_json_that_cannot_be_parsed_is_a_fault_too(tmp_path):
    rt, _ = upgraded("saved_by_tank_v2.json", tmp_path)
    rt.store.db.execute("UPDATE kv SET value = '{' WHERE key LIKE 'oil_tank%'")
    rt = house(Store(tmp_path / "radiate.db"), rt.wall)
    rt.restore()
    await rt.step()
    assert alert(rt, "oil.fault") is not None


async def test_a_new_house_has_no_fault():
    rt = house()
    rt.restore()
    await rt.step()
    assert not [c for c in codes(rt) if c.startswith("oil.")]


async def test_a_leak_moves_into_unexplained_as_soon_as_the_alert_is_up():
    rt = await settled()
    last, level = rt.tank.days[-1], rt.tank.level
    rt.wall.t -= 6 * 3600  # from midnight
    rt.tank.level_at = None
    for i in range(1, 8):
        for _ in range(48):
            level -= 37.6 / 48
            rt.report_oil_tank(level, rt.wall.t, "sensor.oil")
            rt.wall.t += 1800
        s = a_day(last.day + i)
        rt.daily.add(s)
        rt.state.ledger.history = [*rt.state.ledger.history, s][-7:]
        rt.state.ledger.today = DayTotals(last.day + i + 1, metered_s=60.0)
        rt._close_tank_day(s, rt.wall.t)
        await rt.step()
    assert "oil.unexplained" in codes(rt)
    oil = rt.describe()["oil"]
    assert oil["month"]["unexplained"]["litres"] > 100
    assert re.search(r"losing about 3\d L", alert(rt, "oil.unexplained"))


async def test_today_is_never_more_than_a_day_when_the_clock_jumps():
    """After a long power cut the open day is still the old one until the next tick."""
    rt = await settled()
    rt.wall.t += 45 * 86400
    day = rt.describe()["oil"]["today"]["appliances"]["range_cooker"]
    assert day["litres"] == pytest.approx(1.4, abs=0.02)  # 06:00
    rt.wall.t -= 50 * 86400
    day = rt.describe()["oil"]["today"]["appliances"]["range_cooker"]
    assert day["litres"] == pytest.approx(1.4, abs=0.02)


async def test_yesterday_is_the_last_closed_day_after_an_outage():
    rt = await settled()
    closed = rt.describe()["oil"]["yesterday"]
    rt.state.ledger.today.day += 3
    rt.wall.t += 3 * 86400
    oil = rt.describe()["oil"]
    assert oil["yesterday"] == closed
    assert oil["month"]["days_missing"] == 3


@pytest.mark.parametrize(
    "switches",
    [{"range_cooker": {"a": 1}}, {"range_cooker": [[1]]}, {"range_cooker": 3}, [1], 7, "x"],
)
async def test_bad_saved_switches_do_not_stop_the_start(switches, tmp_path):
    rt = await settled(tmp_path / "a.db")
    rt._save_runtime(rt.driver.clock())
    saved, _ = rt.store.get("runtime")
    rt.store.put("runtime", {**saved, "appliances": switches})
    again = house(Store(tmp_path / "a.db"), rt.wall)
    again.restore()
    await again.step()
    assert again.describe()["oil"]["appliances"][0]["on"] is True


async def test_the_switch_of_an_appliance_that_is_removed_is_forgotten():
    rt = await settled()
    handle(rt, "POST", "appliances/range_cooker", {"on": False})
    named = rt.cfg
    rt.cfg = replace(rt.cfg, tank=replace(rt.cfg.tank, appliances=()))
    await rt.step()
    assert rt.switches.dump() == {}
    rt.cfg = named
    await rt.step()
    assert rt.describe()["oil"]["appliances"][0]["on"] is True
