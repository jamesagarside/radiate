"""The oil tank model over weeks of simulated readings: refills, drops, sensor faults,
outages, leaks and a wrong clock (radiate.core.tank)."""

from __future__ import annotations

import json
import random
from collections.abc import Callable
from dataclasses import dataclass

import pytest

from radiate.core.tank import EPOCH_DAY, Tank, TankDay
from radiate.core.types import TankConfig

DAY = 86400.0
H = 3600.0
FIRST = 739_900  # the first day's label
T0 = (FIRST - EPOCH_DAY) * DAY
STEP = 22.2  # litres in a centimetre
NOZZLE = 1.64
COOKER = TankConfig(other_consumer="Range cooker")


@dataclass
class Closed:
    """A day as it closed."""

    litres: float  # really in the tank
    view: dict
    alerts: dict[str, str]

    @property
    def use(self) -> dict:
        return self.view["measured_use"]


def summary(day: int, hours: float, **kw) -> dict:
    burner = {"metered": True, "store_hours": 0.0}
    base = {"day": day, "partial": False, "basis": "firing", "burner_hours": hours}
    return {**base, "burner": burner, **kw}


def simulate(
    days: int,
    use: float | Callable[[int], float] = 7.6,
    boiler: float = 2.0,
    start: float = 1000.0,
    seed: int = 0,
    cfg: TankConfig | None = None,
    added: tuple[float, float] | None = None,  # (day, litres)
    outage: tuple[float, float] | None = None,  # (from day, to day)
    wrong: tuple[float, float, float] | None = None,  # (from day, to day, litres shown)
    first: float = 0.0,  # the day of the first reading
    varies: float = 0.0,  # standard deviation of the other use, litres a day
    boiler_varies_h: float = 0.35,
    nozzle: float | None = NOZZLE,
) -> dict[int, Closed]:
    """Days from 1, as they close. The sender reads every half hour to a whole centimetre,
    and Home Assistant repeats it every 15 minutes."""
    rng = random.Random(seed)
    cfg = cfg or TankConfig()
    tank, history, out, litres, shown = Tank(), [], {}, start, None
    phase = rng.random() * STEP
    for d in range(days):
        hours = max(0.0, rng.gauss(boiler / NOZZLE, boiler_varies_h)) if boiler else 0.0
        other = (use(d) if callable(use) else use) - boiler + rng.gauss(0, varies)
        for q in range(96):
            x, t = d + q / 96, T0 + (d + q / 96) * DAY
            litres = max(0.0, litres - max(0.0, hours * NOZZLE + other) / 96)
            if added and x <= added[0] < x + 1 / 96:
                litres += added[1]
            if x < first or (outage and outage[0] <= x < outage[1]):
                shown = None
                continue
            if q % 2 == 0 or shown is None:
                shown = round((litres + phase) / STEP + rng.gauss(0, 0.25)) * STEP - phase
                if wrong and wrong[0] <= x < wrong[1]:
                    shown = wrong[2]
            tank.report(max(0.0, shown), t, t, "sensor.oil", cfg)
        now = T0 + (d + 1) * DAY
        s = summary(FIRST + d, hours)
        history = [*history, s][-7:]
        tank.close_day(s, now, cfg)
        view = tank.view(now, history, nozzle, str, cfg)
        alerts = {a.code: a.message for a in tank.alerts(view, now)}
        out[d + 1] = Closed(litres, json.loads(json.dumps(view)), alerts)
    return out


def left(c: Closed, rate: float) -> float:
    return c.litres / rate


# --- steady use -----------------------------------------------------------------------


@pytest.mark.parametrize("seed", range(4))
def test_steady_use_is_measured_from_day_four_with_a_range_that_settles(seed):
    run = simulate(21, seed=seed)
    for d in range(5, 22):
        c = run[d]
        truth = (1000 - c.litres) / d
        assert c.use["low"] <= truth <= c.use["high"]
        assert c.view["use_rate"] == "measured"
        assert c.view["days_left_low"] <= left(c, truth) + 2
        assert c.view["days_left_high"] >= left(c, truth) - 2
    assert run[7].use["high"] - run[7].use["low"] < 4
    assert run[10].use["status"] == "measured"
    assert run[21].use["high"] - run[21].use["low"] < 1.5


def test_a_sensor_that_starts_late_in_the_day_does_not_pull_the_rate_down():
    # Its first day has 36 minutes of readings: not a day's level.
    tank = Tank()
    for i in range(4):
        tank.report(1000, T0 + (23.4 + i / 10) * H, T0 + (23.4 + i / 10) * H, None)
    tank.close_day(summary(FIRST, 1.0), T0 + DAY)
    assert tank.level == 1000 and tank.days[0].level is None
    runs = [simulate(10, seed=s, first=23.4 / 24)[10] for s in range(12)]
    off = [c.use["litres_per_day"] - (1000 - c.litres) / 10 for c in runs]
    assert abs(sum(off) / len(off)) < 0.12


def test_slow_summer_use_is_measured_and_never_gives_an_absurd_figure():
    run = simulate(45, use=2.0, boiler=1.0)
    assert run[14].use["status"] == "provisional"
    assert run[45].use["litres_per_day"] == pytest.approx(2, abs=0.3)
    for c in run.values():
        assert (c.view["days_left_high"] or 0) <= 3 * 365


def test_no_use_at_all_gives_no_rate_and_no_alert():
    run = simulate(14, use=0.0, boiler=0.0)
    assert run[14].view["days_left"] is None and run[14].alerts == {}


def test_below_the_reserve_there_are_no_days_left():
    run = simulate(14, start=150, cfg=TankConfig(reserve_l=100))
    v = run[14].view
    assert (v["days_left"], v["days_left_low"], v["days_left_high"]) == (0, 0, 0)
    assert "oil.low" in run[14].alerts


# --- refills, drops and a sensor that is wrong ------------------------------------------


@pytest.mark.parametrize(("litres", "jumps"), [(1000, "refills"), (-300, "drops")])
def test_the_measured_rate_outlives_a_refill_and_a_drop(litres, jumps):
    run = simulate(32, added=(20.4, litres))
    assert len(run[32].view[jumps]) == 1
    for d in range(21, 33):
        c = run[d]
        assert c.view["use_rate"] == "measured", d
        assert c.view["days_left"] == pytest.approx(left(c, 7.4), rel=0.12), d
        assert c.view["shares"]["other_litres_per_day"] is not None
        assert "oil.accounting_mismatch" in c.alerts


def test_a_small_top_up_does_not_pull_the_rate_down():
    run = simulate(16, added=(8.4, 120))
    assert run[16].view["refills"] == []  # too small to call a refill
    assert run[16].use["litres_per_day"] == pytest.approx(7.4, abs=0.6)


@pytest.mark.parametrize("wrong", [(20.4, 20.57, 2300.0), (20.4, 21.65, 400.0)])
def test_a_level_that_comes_back_was_the_sensor(wrong):
    # A constant wrong value for 4 hours, and for 30 across a midnight.
    run = simulate(26, wrong=wrong)
    end = run[26].view
    assert end["refills"] == [] and end["drops"] == []
    assert run[23].view["use_rate"] == "measured"
    assert run[26].use["litres_per_day"] == pytest.approx(7.4, abs=0.5)
    assert "oil.sudden_drop" not in run[23].alerts
    if wrong[2] > 1000:
        assert not any("oil.sudden_drop" in c.alerts for c in run.values())


@pytest.mark.parametrize("days", [3, 28])
def test_what_is_used_in_an_outage_is_not_a_sudden_drop(days):
    back = 15.3 + days
    run = simulate(int(back) + 12, outage=(15.3, back))
    assert not any("oil.sudden_drop" in c.alerts for c in run.values())
    assert run[int(back) + 12].view["drops"] == []
    for d in range(16, int(back) + 13):
        c = run[d]
        assert c.view["use_rate"] == "measured"
        assert c.view["days_left"] == pytest.approx(left(c, 7.4), rel=0.15), d


def test_oil_taken_in_an_outage_is_still_a_sudden_drop():
    run = simulate(24, added=(17.0, -400), outage=(15.3, 20.3))
    assert "oil.sudden_drop" in run[21].alerts
    assert run[24].use["litres_per_day"] == pytest.approx(7.4, abs=0.6)


# --- readings that stop -----------------------------------------------------------------


def test_days_left_count_down_without_readings_and_the_householder_is_told():
    run = simulate(90, start=700, outage=(20.0, 999))
    assert "oil.level_stale" not in run[20].alerts
    assert "oil.level_stale" in run[22].alerts
    assert run[22].view["stale"] is True and run[22].view["level_litres"] is not None
    for d in (30, 45, 60):
        assert run[d].view["days_left"] == pytest.approx(left(run[d], 7.4), abs=7)
    assert "oil.low" in run[85].alerts


def test_a_frozen_level_is_noticed_once_the_boiler_should_have_moved_it():
    run = simulate(40, boiler=3.0, wrong=(20.0, 99, 846.0))
    late = [
        d for d, c in run.items() if "by much less" in c.alerts.get("oil.accounting_mismatch", "")
    ]
    assert late and 24 <= late[0] <= 32


# --- a rate that changes ----------------------------------------------------------------


@pytest.mark.parametrize("cfg", [TankConfig(), COOKER])
def test_a_leak_is_in_the_range_within_days_and_raises_an_alert(cfg):
    run = simulate(60, use=lambda d: 7.6 + 30 * (d >= 20), start=2500, cfg=cfg)
    up = [d for d, c in run.items() if "oil.other_use_up" in c.alerts]
    assert 21 <= up[0] <= 25
    assert up == list(range(up[0], 61))  # it goes on, and so does the alert
    assert run[24].use["status"] == "provisional" and run[24].use["trend"] == "up"
    for d in range(26, 61):
        c = run[d]
        assert c.use["low"] <= 37.6 <= c.use["high"] + 1, d
        assert c.view["days_left_low"] <= left(c, 37.6) + 2, d
    assert "check for a leak" in run[30].alerts["oil.other_use_up"]


def test_a_doubled_use_is_in_the_range():
    run = simulate(48, use=lambda d: 5 + 5 * (d >= 20), start=1500)
    for d in range(25, 49):
        assert run[d].use["high"] >= 9.4, d
    assert run[32].view["days_left"] == pytest.approx(left(run[32], 10), rel=0.15)


@pytest.mark.parametrize("seed", range(3))
def test_a_slow_leak_shows_through_a_named_appliance(seed):
    run = simulate(60, use=lambda d: 7.6 + 3 * (d >= 30), start=2500, cfg=COOKER, seed=seed)
    up = [d for d, c in run.items() if "oil.other_use_up" in c.alerts]
    assert up and 31 <= up[0] <= 42 and up[-1] == 60
    assert run[up[0]].alerts["oil.other_use_up"].startswith("Range cooker now takes about")


@pytest.mark.parametrize("seed", range(3))
def test_ordinary_weeks_raise_no_alert(seed):
    cooker = simulate(70, varies=1.0, start=2500, cfg=COOKER, seed=seed)
    boiler = simulate(70, use=7.0, boiler=7.0, boiler_varies_h=1.5, start=2500, seed=seed)
    assert all(c.alerts == {} for c in (*cooker.values(), *boiler.values()))


def test_a_rise_without_burner_metering_still_raises_an_alert():
    run = simulate(40, use=lambda d: 7.6 + 10 * (d >= 20), start=2000, nozzle=None)
    assert any("oil.use_up" in c.alerts for d, c in run.items() if 22 <= d <= 27)
    assert not any("oil.use_up" in c.alerts for d, c in run.items() if d <= 20)


# --- a wrong clock and bad saved data ---------------------------------------------------


def tank_at(*labels: int) -> Tank:
    tank = Tank()
    for i, label in enumerate(labels):
        t = T0 + i * DAY
        for q in range(97):
            tank.report(1000 - 8 * i, t + q * 900, t + q * 900, None)
        tank.close_day(summary(label, 1.0), T0 + (label - FIRST + 1) * DAY)
    return tank


def test_a_day_closed_twice_is_one_day():
    """The clock steps back over midnight: the ledger closes a day, the next and the first
    again (`radiate.core.accounting`)."""
    tank = tank_at(FIRST, FIRST + 1, FIRST + 2, FIRST + 3)
    now = T0 + 3 * DAY
    for label, partial in ((FIRST + 4, True), (FIRST + 3, True), (FIRST + 4, False)):
        tank.close_day(summary(label, 0.0, partial=partial), now)
        view = tank.view(now, [], NOZZLE, str)
        tank.alerts(view, now)
    assert [d.day for d in tank.days] == [FIRST + i for i in range(5)]
    assert tank.days[3].whole and tank.days[3].firing_h == 1.0  # not the few seconds again


def test_a_day_from_before_the_clock_was_set_is_left_out():
    tank = tank_at(FIRST, FIRST + 1, FIRST + 2)
    tank.close_day(summary(EPOCH_DAY, 0.0, partial=True), T0 + 3 * DAY)  # 1 January 1970
    assert [d.day for d in tank.days] == [FIRST, FIRST + 1, FIRST + 2]


def test_restore_coerces_numbers_sorts_days_and_refuses_the_rest():
    tank = tank_at(FIRST, FIRST + 1, FIRST + 2, FIRST + 3)
    good = json.loads(json.dumps(tank.dump()))
    text = {**good, "level": str(good["level"]), "first_at": str(good["first_at"])}
    text["days"] = [[d, str(lv), str(h), w, j] for d, lv, h, w, j in reversed(good["days"])]
    again = Tank.restore(text)
    assert again == tank
    again.alerts(again.view(T0 + 4 * DAY, [], NOZZLE, str), T0 + 4 * DAY)
    twice = Tank.restore({**good, "days": good["days"] + good["days"][-1:]})
    assert len(twice.days) == 4
    twice.view(T0 + 4 * DAY, [], NOZZLE, str)
    for bad in ({"level": "full"}, {"level_at": float("nan")}, {"days": [[1, 2]]}, {"rise": "x"}):
        assert Tank.restore({**good, **bad}) == Tank()


def test_day_levels_saved_by_1_2_are_not_fitted():
    """1.2 saved a median at midnight, up to a sensor step out. These are a house's, at a
    true 7.6 L a day: they fit 5.6."""
    levels = [1034, 1034, 1034, 1034, 1012, 1012, 1012, 1012, 989, 989, 989]
    days = [[FIRST + i, v, 1.2, True, False] for i, v in enumerate(levels)]
    now = T0 + 11 * DAY
    saved = {"readings": [[now - i * H, 967.0] for i in (3, 2, 1)], "first_at": T0, "days": days}
    tank = Tank.restore(saved)
    view = tank.view(now, [summary(1, 1.2)], NOZZLE, str)
    assert view["measured_use"]["litres_per_day"] is None
    assert tank.days[0] == TankDay(FIRST, None, 1.2, True)  # the hours are good
