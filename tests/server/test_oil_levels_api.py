"""The tank's daily levels for the Oil view's chart (`GET /api/v1/oil-tank/levels`)."""

from __future__ import annotations

import json
from datetime import date, datetime, timedelta

import pytest
from aiohttp.test_utils import TestClient, TestServer
from test_oil_costs_api import broken, settled
from test_outdoor_api import TZ, H, make

from radiate.core.tank import DAYS_KEPT, Tank, TankDay
from radiate.server.app import create_app
from radiate.server.bridge import DemoSession, RequestError, handle

TODAY = datetime(2026, 11, 18, tzinfo=TZ).date()  # `settled` leaves the house here


def levels(rt, query: str = "") -> list[dict]:
    return handle(rt, "GET", f"oil-tank/levels{query}")["days"]


async def test_each_closed_day_has_its_date_and_level():
    days = levels(await settled(days=17))
    assert len(days) == 17
    assert days[0] == {"day": "2026-11-01", "litres": 1100, "jump": False}
    assert days[-1]["day"] == "2026-11-17"
    assert days[-1]["litres"] == round(1100 - 7.6 * 16)


async def test_a_refill_is_marked_and_a_day_without_readings_has_no_level():
    rt = await settled(days=17)
    rt.tank.days[5].level = None
    rt.tank.days[9].jump = True
    days = levels(rt)
    assert days[5] == {"day": "2026-11-06", "litres": None, "jump": False}
    assert [d["day"] for d in days if d["jump"]] == ["2026-11-10"]


async def test_days_radiate_was_off_are_given_without_a_level():
    rt = await settled(days=17)
    del rt.tank.days[4:7]
    days = levels(rt)
    assert len(days) == 17
    assert [d["day"] for d in days if d["litres"] is None] == [
        "2026-11-05",
        "2026-11-06",
        "2026-11-07",
    ]


async def test_sixty_days_unless_asked_for_more_and_never_more_than_are_kept():
    rt = await settled(days=17)
    first = TODAY.toordinal() - DAYS_KEPT
    rt.tank.days = [TankDay(first + i, 2000.0 - 5 * i, 2.0, True) for i in range(DAYS_KEPT)]
    assert len(levels(rt)) == 60
    assert levels(rt)[0]["day"] == (TODAY - timedelta(days=60)).isoformat()
    assert len(levels(rt, "?days=7")) == 7
    assert len(levels(rt, f"?days={DAYS_KEPT}")) == DAYS_KEPT
    assert all(d["day"] < TODAY.isoformat() for d in levels(rt))


async def test_a_tank_last_read_long_ago_leaves_out_days_before_the_window():
    rt = await settled(days=17)
    for d in rt.tank.days:
        d.day -= 50
    days = levels(rt)
    assert days[0]["day"] == (TODAY - timedelta(days=60)).isoformat()
    assert days[-1]["day"] == date.fromordinal(rt.tank.days[-1].day).isoformat()


@pytest.mark.parametrize(
    "query",
    ["0", "-1", str(DAYS_KEPT + 1), "1e3", "ten", "7.5", "9" * 5000]
    + ["%20%2B7%20", "%2B7", "7%20", "7%0A", "1_0", "007", "%EF%BC%97", "%D9%A7"],
)
async def test_bad_spans(query):
    with pytest.raises(RequestError) as err:
        levels(await settled(), f"?days={query}")
    assert err.value.status == 400
    assert err.value.text == f"days must be a whole number from 1 to {DAYS_KEPT}"


async def test_no_tank_sensor_gives_no_days():
    rt = make()
    await rt.step()
    assert levels(rt) == []


async def test_a_tank_fault_gives_no_days_and_no_error(monkeypatch):
    rt = await settled()
    with monkeypatch.context() as m:
        m.setattr(Tank, "view", broken)
        await rt.step()
        assert rt.describe()["oil_tank"]["fault"] is True
        assert levels(rt) == []
    await rt.step()
    assert len(levels(rt)) == 17


@pytest.mark.parametrize("day", [None, "x"])
async def test_days_that_make_no_sense_give_no_days_and_no_error(day, caplog):
    rt = await settled()
    rt.tank.days[3].day = day
    assert levels(rt) == []
    assert levels(rt) == []
    assert caplog.text.count("Traceback") == 1  # logged once, however often it is asked


async def test_over_http():
    rt = await settled()
    async with TestClient(TestServer(create_app(rt, token="secret"))) as c:
        url = "/api/v1/oil-tank/levels"
        assert (await c.get(url)).status == 401
        resp = await c.get(f"{url}?days=3", headers=H)
        assert resp.status == 200
        assert [d["day"] for d in (await resp.json())["days"]] == [
            "2026-11-15",
            "2026-11-16",
            "2026-11-17",
        ]
        assert (await c.get(f"{url}?days=0", headers=H)).status == 400


def test_the_browser_demo_has_a_tank_with_a_chart():
    demo = DemoSession()
    demo.step(5)
    reply = json.loads(demo.request("GET", "oil-tank/levels?days=60"))
    assert reply["status"] == 200
    days = reply["body"]["days"]
    assert len(days) == 60
    assert sum(d["jump"] for d in days) == 1
    state = json.loads(demo.request("GET", "state"))["body"]
    assert state["oil_tank"]["days_left"] is not None and not state["oil_tank"]["stale"]
    assert state["oil"]["appliances"][0]["name"] == "Range cooker"
    assert not [a for a in state["alert_details"] if a["code"].startswith("oil")]
