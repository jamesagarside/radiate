"""What each oil appliance uses and costs (radiate.core.oil)."""

from __future__ import annotations

import json
from dataclasses import replace
from datetime import date

import pytest
from test_tank_scenarios import COOKER, FIRST, NOZZLE, RANGE, STEP, T0, simulate, summary

from radiate.core.oil import Costs, Price, Switches, figures
from radiate.core.tank import DAY_S, Tank, TankDay
from radiate.core.types import TankConfig

PRICED = replace(COOKER, price_per_litre=1.08)
# Day 1 of `simulate` is the first of a month of 31 days.
MONTH = date(2026, 12, 1).toordinal() - FIRST


class House:
    """Keeps the costs through `simulate`, from day 1 on the first of December."""

    def __init__(self, cfg: TankConfig = PRICED, off=None, restart: int | None = None) -> None:
        self.cfg, self.costs, self.switches = cfg, Costs(), Switches()
        self.off, self.restart, self.closed = off, restart, {}

    def each(self, tank, s, now, view, history) -> None:
        for at, on in zip(self.off or (), (False, True), strict=False):
            if T0 + at * DAY_S <= now:
                self.switches.set("range_cooker", on, T0 + at * DAY_S)
        n = s["day"] - FIRST + 1
        self.costs.close(s, tank, view, self.cfg, self.switches, now - DAY_S, now, NOZZLE)
        if n == self.restart:
            self.costs = Costs.restore(json.loads(json.dumps(self.costs.dump())))
        today = {**summary(s["day"] + 1, 0.0), "burner": {"metered": False}}
        oil = figures(
            self.costs, tank, view, self.cfg, self.switches, today, history, now, now, NOZZLE, str
        )
        self.closed[n] = json.loads(json.dumps(oil))


@pytest.fixture(autouse=True)
def december(monkeypatch):
    """`simulate` labels its days from FIRST; make that the first of a month."""
    import test_tank_scenarios as scenarios

    first = date(2026, 12, 1).toordinal()
    monkeypatch.setattr(scenarios, "FIRST", first)
    monkeypatch.setitem(globals(), "FIRST", first)


def run(days: int, house: House | None = None, **kw):
    house = house or House()
    out = simulate(days, cfg=house.cfg, each=house.each, **kw)
    return out, house.closed


def adds_up(split: dict) -> None:
    parts = [split["boiler"], *split["appliances"].values()]
    if split["unexplained"]:
        parts.append(split["unexplained"])
    for key in ("litres", "cost"):
        assert split["tank"][key] == pytest.approx(sum(p[key] for p in parts), abs=0.001)
        b = split["boiler"]
        assert b[key] == pytest.approx(b["heating"][key] + b["hot_water"][key], abs=0.001)


# --- the card's December test ----------------------------------------------------------------


@pytest.mark.parametrize("seed", range(4))
def test_december(seed):
    _, oil = run(30, seed=seed)
    last = oil[30]
    (cooker,) = last["appliances"]
    assert cooker["litres_per_day"] == pytest.approx(5.6, abs=0.6)
    assert cooker["low"] <= 5.6 <= cooker["high"]
    assert cooker["basis"] == "measured" and cooker["on"] is True
    assert cooker["usual_litres_per_day"] == pytest.approx(5.6, abs=0.9)
    day = last["per_day"]
    assert day["tank"]["litres"] == pytest.approx(7.6, abs=0.6)
    assert day["tank"]["cost"] == pytest.approx(7.6 * 1.08, abs=0.7)
    for split in (day, last["today"], last["yesterday"], last["month"]):
        adds_up(split)
        assert split["unexplained"] is None
    heat = day["appliances"]["range_cooker"]
    assert heat["kwh"] == pytest.approx(heat["litres"] * 10.35 * 0.6, abs=0.1)
    assert last["month"]["from"] == "2026-12-01"
    assert last["month"]["days"] == 30 and last["month"]["days_missing"] == 0
    assert last["price"] == {
        "per_litre": 1.08,
        "currency": "GBP",
        "source": "config",
        "at": None,
    }


# --- the month agrees with the tank ------------------------------------------------------------


@pytest.mark.parametrize("seed", range(8))
@pytest.mark.parametrize("added", [(), (13.4, 1400.0), [(6.3, 900.0), (21.6, 500.0)]])
@pytest.mark.parametrize(
    "cfg", [PRICED, replace(PRICED, appliances=(replace(RANGE, rated_lpd=7.5),))]
)
def test_after_30_days_the_month_is_within_a_sensor_step_of_the_tank(cfg, added, seed):
    out, oil = run(30, House(cfg, restart=15), seed=seed, added=added, varies=1.0)
    put_in = sum(v for _, v in ([added] if isinstance(added, tuple) and added else added))
    used = 1000.0 + put_in - out[30].litres
    assert oil[30]["month"]["tank"]["litres"] == pytest.approx(used, abs=STEP)


@pytest.mark.parametrize("seed", range(4))
def test_the_month_agrees_when_the_draw_changes_in_it(seed):
    out, oil = run(30, seed=seed, use=lambda d: 5.0 if d < 14 else 7.5)
    assert oil[30]["month"]["tank"]["litres"] == pytest.approx(1000 - out[30].litres, abs=STEP)


@pytest.mark.parametrize("seed", range(4))
def test_the_month_agrees_when_the_cooker_goes_off_and_on(seed):
    off = (10.4, 20.3)
    out, oil = run(30, House(off=off), seed=seed, off=off)
    assert oil[15]["appliances"][0]["on"] is False
    assert oil[15]["today"]["appliances"]["range_cooker"]["litres"] == 0
    assert oil[15]["per_day"]["tank"]["litres"] == pytest.approx(2.0, abs=0.5)
    assert oil[15]["appliances"][0]["switched_at"]
    assert oil[30]["month"]["tank"]["litres"] == pytest.approx(1000 - out[30].litres, abs=STEP)
    cooker = oil[30]["month"]["appliances"]["range_cooker"]["litres"]
    assert cooker == pytest.approx(5.6 * (30 - 9.9), abs=STEP)


# --- a leak --------------------------------------------------------------------------------------


@pytest.mark.parametrize("seed", range(4))
def test_a_leak_is_kept_apart_from_the_cooker(seed):
    out, oil = run(30, seed=seed, start=2500.0, leak=lambda d: 30.0 * (d >= 20))
    up = [d for d, c in out.items() if "oil.unexplained" in c.alerts]
    before, after = oil[up[0] - 1]["month"], oil[30]["month"]
    assert before["unexplained"] is None
    assert after["unexplained"]["litres"] == pytest.approx(300, abs=1.5 * STEP)
    assert after["appliances"]["range_cooker"]["litres"] == pytest.approx(168, abs=1.5 * STEP)
    assert after["tank"]["litres"] == pytest.approx(2500 - out[30].litres, abs=STEP)
    adds_up(after)
    adds_up(oil[30]["per_day"])
    assert oil[30]["per_day"]["unexplained"]["litres"] == pytest.approx(30, abs=4)


def test_unexplained_use_with_no_appliance_named():
    cfg = replace(PRICED, appliances=())
    _, oil = run(20, House(cfg), seed=1)
    assert oil[20]["appliances"] == []
    assert oil[20]["month"]["unexplained"]["litres"] == pytest.approx(5.6 * 20, abs=STEP)
    _, oil = run(20, House(cfg), seed=1, use=2.0)
    assert oil[20]["month"]["unexplained"] is None
    adds_up(oil[20]["month"])


# --- what is not known ----------------------------------------------------------------------------


def test_days_before_there_is_a_draw_are_filled_in_later():
    _, oil = run(12, seed=2)
    assert oil[1]["month"]["days"] == 0 and oil[1]["month"]["days_missing"] == 1
    assert oil[1]["month"]["tank"]["litres"] is None
    assert oil[12]["month"]["days"] == 12 and oil[12]["month"]["days_missing"] == 0


def test_a_rated_draw_gives_figures_from_the_first_day():
    cfg = replace(PRICED, appliances=(replace(RANGE, rated_lpd=5.6),))
    _, oil = run(1, House(cfg))
    (cooker,) = oil[1]["appliances"]
    assert cooker["basis"] == "rated" and cooker["litres_per_day"] == 5.6
    assert (cooker["low"], cooker["high"]) == (4.2, 7.0)
    assert oil[1]["month"]["tank"]["litres"] == pytest.approx(7.6, abs=1.5)


def test_without_metering_only_the_tank_total_is_given():
    house = House()
    tank = Tank(days=[TankDay(FIRST + i, 900 - 7.6 * i, None, False) for i in range(12)])
    tank.level, tank.level_at, tank.first_at = 800.0, T0, T0
    now = T0 + 12 * DAY_S
    view = tank.view(now, [], None, str, PRICED)
    bare = {"day": FIRST + 11, "partial": False, "basis": "relay", "burner": {"metered": False}}
    house.costs.close(bare, tank, view, PRICED, house.switches, now - DAY_S, now, None)
    oil = figures(
        house.costs,
        tank,
        view,
        PRICED,
        house.switches,
        {**bare, "day": FIRST + 12},
        [],
        now,
        now + DAY_S / 2,
        None,
        str,
    )
    assert oil["today"]["tank"]["litres"] == 3.8
    assert oil["today"]["boiler"]["litres"] is None
    assert oil["today"]["appliances"]["range_cooker"]["litres"] is None
    assert oil["yesterday"]["tank"]["litres"] == 7.6


# --- prices ---------------------------------------------------------------------------------------


def test_a_new_price_leaves_closed_days_at_theirs():
    house = House(replace(PRICED, price_per_litre=1.0))
    run(20, house, seed=3)
    litres = house.closed[20]["month"]["tank"]["litres"]
    assert house.closed[20]["month"]["tank"]["cost"] == pytest.approx(litres, abs=0.1)
    house.costs.price = Price(2.0, "EUR", "home_assistant", T0)
    assert all(d.price == 1.0 for d in house.costs.days)


def test_without_a_price_there_are_litres_and_no_costs_until_one_comes():
    house = House(COOKER)
    run(10, house, seed=3)
    month = house.closed[10]["month"]
    assert house.closed[10]["price"] is None
    assert month["tank"]["litres"] > 50 and month["tank"]["cost"] is None
    house.costs.set_price(Price(1.08, "GBP", "home_assistant", T0))
    assert all(d.price == 1.08 for d in house.costs.days)  # the first price fills them in


# --- heating and hot water -------------------------------------------------------------------------


def test_heating_and_hot_water_add_up_to_the_boiler():
    house = House(replace(PRICED, appliances=(replace(RANGE, rated_lpd=5.6),)))
    s = summary(FIRST, 1.0, burner={"metered": True, "store_hours": 0.8})
    s |= {"litres": 1.64, "litres_total": 2.3, "burner_hours_total": 1.4}  # 0.4 h of both
    tank = Tank(days=[TankDay(FIRST, 900.0, 1.4, True)])
    view = tank.view(T0, [s], NOZZLE, str, house.cfg)
    house.costs.close(s, tank, view, house.cfg, house.switches, T0 - DAY_S, T0, NOZZLE)
    (day,) = house.costs.days
    assert day.heating == 1.64 and day.hot_water == pytest.approx(0.66)
    old = {k: v for k, v in s.items() if not k.endswith("_total")}  # saved by 1.2
    old["burner"] = {**s["burner"], "store_litres": 0.66}
    house.costs.close(old, tank, view, house.cfg, house.switches, T0 - DAY_S, T0, NOZZLE)
    assert house.costs.days[0].hot_water == pytest.approx(0.66)


# --- switches --------------------------------------------------------------------------------------


def test_the_part_of_a_day_an_appliance_was_on():
    sw = Switches()
    assert sw.on("a") is True and sw.at("a") is None and sw.share("a", 0, 10) == 1
    assert sw.set("a", False, 4) is True and sw.set("a", False, 5) is False
    assert sw.share("a", 0, 10) == 0.4 and sw.on("a") is False and sw.at("a") == 4
    sw.set("a", True, 8)
    assert sw.share("a", 0, 10) == 0.6
    two = TankConfig(
        appliances=(replace(RANGE, rated_lpd=6.0), replace(RANGE, id="b", rated_lpd=2.0))
    )
    sw.set("b", False, 9)
    assert sw.weight(two) == 0.75 and sw.weight(TankConfig()) == 1
    assert Switches.restore(json.loads(json.dumps(sw.dump()))) == sw
    for bad in (None, 3, {"a": 1}, {"a": [["x", True]]}, {"a": [[float("nan"), True]]}):
        assert Switches.restore(bad).on("a") is True
    for i in range(500):
        sw.set("a", bool(i % 2), float(i))
    assert len(sw.changes["a"]) <= 50


# --- saved state -----------------------------------------------------------------------------------


def test_what_is_saved_is_bounded_and_bad_data_starts_again():
    house = House()
    run(31, house, seed=1)
    assert len(house.costs.days) == 31
    saved = json.loads(json.dumps(house.costs.dump()))
    assert Costs.restore(saved) == house.costs
    row = saved["days"][-1]
    many = [[row[0] - i, *row[1:]] for i in range(50_000)]
    assert len(Costs.restore({**saved, "days": many}).days) <= 31
    for bad in (None, 3, {"days": 3}, {**saved, "days": [[1]]}, {**saved, "version": 99}):
        assert Costs.restore(bad) is None
    nan = [[row[0], float("nan"), *row[2:]]]
    assert Costs.restore({**saved, "days": nan}) is None


def test_the_next_month_starts_again():
    _, oil = run(33, seed=1)
    assert oil[30]["month"]["from"] == "2026-12-01"
    assert oil[31]["month"]["from"] == "2027-01-01" and oil[31]["month"]["days"] == 0
    assert oil[31]["yesterday"]["tank"]["litres"] > 4
    assert oil[33]["month"]["days"] == 2 and oil[33]["month"]["tank"]["litres"] < 30
