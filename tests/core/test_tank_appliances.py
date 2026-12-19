"""A range cooker on the tank: its draw, turning it off and on, and oil that nothing
explains (radiate.core.tank)."""

from __future__ import annotations

import json
from dataclasses import replace

import pytest
from test_tank_scenarios import COOKER, FIRST, NOZZLE, RANGE, T0, left, simulate, summary

from radiate.core.tank import DAY_S, WEIGHTS_KEPT, Tank, TankDay
from radiate.core.types import TankConfig


def rated(litres: float) -> TankConfig:
    return TankConfig(appliances=(replace(RANGE, rated_lpd=litres),))


def up(run) -> list[int]:
    return [d for d, c in run.items() if "oil.unexplained" in c.alerts]


# --- the card's December test -------------------------------------------------------------


@pytest.mark.parametrize("seed", range(4))
def test_december_gives_the_cooker_its_share_and_no_alert(seed):
    run = simulate(30, use=7.6, boiler=2.0, seed=seed, cfg=COOKER)
    assert all(not c.alerts for c in run.values())
    shares = run[30].view["shares"]
    assert shares["other_litres_per_day"] == pytest.approx(5.6, abs=0.6)
    assert shares["other_low"] <= 5.6 <= shares["other_high"]
    assert shares["other_name"] == "Range cooker"


@pytest.mark.parametrize("seed", range(4))
@pytest.mark.parametrize("starts", [0, 10, 30])
@pytest.mark.parametrize("cfg", [COOKER, rated(5.7)])
def test_a_30_litre_leak_raises_the_alert_within_a_week(cfg, starts, seed):
    run = simulate(starts + 9, seed=seed, cfg=cfg, start=2500, leak=lambda d: 30.0 * (d >= starts))
    days = up(run)
    assert days and starts < days[0] <= starts + 7
    assert days == list(range(days[0], starts + 10))
    text = run[days[0]].alerts["oil.unexplained"]
    assert "neither the boiler nor the range cooker explains" in text and "leak" in text


# --- off and on ----------------------------------------------------------------------------


@pytest.mark.parametrize("seed", range(4))
def test_turning_it_off_moves_days_left_to_the_boilers_own(seed):
    run = simulate(45, seed=seed, cfg=COOKER, start=1500, off=(20.4, 99))
    before, after = run[20].view, run[21].view
    assert before["use_rate"] == "measured"
    assert before["days_left_boiler_only"] > 2.5 * before["days_left"]
    assert after["use_rate"] == "expected"
    assert after["days_left"] == pytest.approx(after["days_left_boiler_only"], rel=0.2)
    assert after["days_left_low"] < after["days_left"] < after["days_left_high"]
    for d in range(21, 46):
        c = run[d]
        assert c.view["days_left"] == pytest.approx(left(c, 2.0), rel=0.45), d
        assert not c.alerts, (d, c.alerts)
    assert run[45].view["use_rate"] == "measured"


@pytest.mark.parametrize("seed", range(4))
def test_oil_that_still_goes_when_it_is_off_raises_the_alert(seed):
    run = simulate(34, seed=seed, cfg=COOKER, start=1500, told=(20.4, 99))
    days = up(run)
    assert days and 22 <= days[0] <= 29
    text = run[days[0]].alerts["oil.unexplained"]
    assert "If the range cooker is back on, turn it on in Settings" in text


def test_turning_it_back_on_clears_the_alert_at_once():
    run = simulate(40, cfg=COOKER, start=1500, told=(20.4, 32.2))
    assert 32 in up(run)
    assert max(up(run)) == 32


@pytest.mark.parametrize("seed", range(4))
def test_back_on_goes_back_to_the_learnt_draw(seed):
    run = simulate(60, seed=seed, cfg=COOKER, start=1500, off=(30.4, 44.3))
    assert run[45].view["use_rate"] == "expected"
    assert run[45].view["days_left"] == pytest.approx(left(run[45], 7.6), rel=0.2)
    assert run[60].view["use_rate"] == "measured"
    assert all(not c.alerts for c in run.values())


def test_a_leak_stays_up_when_the_cooker_is_turned_off():
    run = simulate(45, cfg=COOKER, start=2500, leak=lambda d: 12.0 * (d >= 25), off=(36.4, 99))
    first = up(run)[0]
    assert 26 <= first <= 32 and up(run) == list(range(first, 46))


def test_turned_off_by_mistake_for_an_hour_changes_nothing():
    plain = simulate(30, cfg=COOKER)
    slip = simulate(30, cfg=COOKER, told=(20.40, 20.44))
    assert slip[21].view["use_rate"] == "measured"
    assert slip[30].view["days_left"] == plain[30].view["days_left"]


@pytest.mark.parametrize("seed", range(3))
def test_a_quiet_level_with_the_cooker_off_is_not_stale(seed):
    """0.6 L a day: a sensor step takes over a month."""
    run = simulate(
        70, use=6.2, boiler=0.6, seed=seed, cfg=COOKER, start=1500, off=(25.3, 99), noise=0.0
    )
    assert not any("oil.level_stale" in c.alerts for c in run.values())
    assert not up(run)


def test_days_left_do_not_count_down_when_nothing_burns_oil():
    tank = Tank()
    tank.follow(1.0, NOZZLE, T0)
    for d in range(12):
        for q in range(48):
            t = T0 + (d + q / 48) * DAY_S
            tank.report(800 - 5.6 * (d + q / 48), t, t, "s", COOKER)
        tank.close_day(summary(FIRST + d, 0.0), T0 + (d + 1) * DAY_S, COOKER)
    off = T0 + 12 * DAY_S
    tank.follow(0.0, NOZZLE, off)
    idle = [summary(FIRST + d, 0.0) for d in range(5, 12)]
    for days in (1, 30, 90):
        view = tank.view(off + days * DAY_S, idle, NOZZLE, str, COOKER)
        assert view["days_left"] is None and view["stuck"] is False
        assert view["use_litres_per_day"] == 0


def test_the_countdown_spans_a_switch():
    """Readings stop; the cooker then runs for 5 days and is off for 10."""
    tank = Tank(days=[TankDay(FIRST + i, 900 - 7.6 * i, 2.0 / NOZZLE, True) for i in range(20)])
    last = T0 + 20 * DAY_S
    tank.level, tank.level_at, tank.first_at = 750.0, last, T0
    tank.follow(1.0, NOZZLE, last)
    tank.learn_draw(COOKER)
    tank.follow(0.0, NOZZLE, last + 5 * DAY_S)
    days = [summary(FIRST + i, 2.0 / NOZZLE) for i in range(20)]
    view = tank.view(last + 15 * DAY_S, days, NOZZLE, str, COOKER)
    assert view["days_left"] == pytest.approx((750 - 15 * 2.0 - 5 * 5.6) / 2.0, abs=4)


# --- the rated draw ----------------------------------------------------------------------


def test_a_rated_draw_gives_days_left_and_low_oil_from_the_first_whole_day():
    run = simulate(3, cfg=rated(5.6), start=120)
    v = run[1].view
    assert v["use_rate"] == "expected"
    assert v["days_left_low"] <= left(run[1], 7.6) <= v["days_left_high"]
    assert "oil.low" in run[1].alerts


def test_a_rated_draw_alone_only_gives_the_high_figure():
    tank = Tank()
    tank.follow(1.0, NOZZLE, T0)
    for i in range(4):
        tank.report(100, T0 + i * 900, T0 + i * 900, "s")
    view = tank.view(T0 + 3600, [], NOZZLE, str, rated(5.6))
    assert view["days_left"] is None and view["days_left_low"] is None
    assert view["days_left_high"] == round(100 / (5.6 * 0.75))


@pytest.mark.parametrize("seed", range(3))
def test_a_rating_too_high_does_not_hide_a_leak(seed):
    run = simulate(70, seed=seed, cfg=rated(7.3), start=2500, leak=lambda d: 3.0 * (d >= 45))
    assert up(run) and 45 < up(run)[0] <= 62


def test_low_oil_is_worded_for_a_step_that_may_be_a_one_off():
    run = simulate(26, start=700, cfg=COOKER, added=(20.4, -120), seed=1)
    soft = [c for c in run.values() if "oil.low" in c.alerts and c.use["step_pending"]]
    for c in soft:
        low, usual = c.view["days_left_low"], c.view["days_left"]
        assert c.alerts["oil.low"] == (
            "The oil level fell faster than usual. If that carries on there are about "
            f"{low} days left. If it was a one-off, about {usual}. Radiate will know in a "
            "day or two"
        )
    assert soft


# --- saved state ---------------------------------------------------------------------------


def test_the_switches_and_the_draw_survive_a_restart():
    tank = Tank()
    for i in range(WEIGHTS_KEPT + 9):
        tank.follow(float(i % 2), NOZZLE, T0 + i * 60)
    assert len(tank.weights) <= WEIGHTS_KEPT
    tank.days = [TankDay(FIRST + i, 900 - 7.6 * i, 1.2, True, drawn=1.0) for i in range(20)]
    tank.follow(1.0, NOZZLE, T0 + 1e6)
    tank.learn_draw(COOKER)
    assert tank.draw is not None
    again = Tank.restore(json.loads(json.dumps(tank.dump())))
    assert again == tank
    again = Tank.restore({**tank.dump(), "weights": [[float(i), i % 2] for i in range(9999)]})
    assert len(again.weights) == WEIGHTS_KEPT
