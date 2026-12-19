"""A range cooker on the tank: its draw, turning it off and on, and oil that nothing
explains (radiate.core.tank)."""

from __future__ import annotations

import json
from dataclasses import replace
from functools import partial

import pytest
from test_tank_scenarios import COOKER, FIRST, NOZZLE, RANGE, STEP, T0, left, simulate, summary

from radiate.config.away import local_iso
from radiate.core.tank import DAY_S, WEIGHTS_KEPT, Draw, Line, Tank, TankDay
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
    run = simulate(50, seed=seed, cfg=COOKER, start=1500, off=(20.4, 99))
    before, after = run[20].view, run[21].view
    assert before["use_rate"] == "measured"
    assert before["days_left_boiler_only"] > 2.5 * before["days_left"]
    assert after["use_rate"] == "expected"
    assert after["days_left"] == pytest.approx(after["days_left_boiler_only"], rel=0.2)
    assert after["days_left_low"] < after["days_left"] < after["days_left_high"]
    for d in range(21, 51):
        c = run[d]
        assert c.view["days_left"] == pytest.approx(left(c, 2.0), rel=0.45), d
        assert not c.alerts, (d, c.alerts)
    assert run[50].view["use_rate"] == "measured"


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


@pytest.mark.parametrize("seed", range(3))
@pytest.mark.parametrize("noise", [0.0, 0.05, 0.1, 0.25])
def test_slow_use_after_a_switch_is_not_measured_from_one_step(noise, seed):
    """0.6 L a day with the cooker off. A quiet sender shows nothing for weeks and then a
    whole step at once, which looks like 3 L a day for that week."""
    run = simulate(
        85, use=6.2, boiler=0.6, boiler_varies_h=0.05, seed=seed, cfg=COOKER, start=1500,
        off=(25.3, 999), noise=noise,
    )  # fmt: skip
    at = run[26].view["level_litres"]
    for d in range(27, 86):
        c = run[d]
        assert not c.alerts, (d, c.alerts)
        if c.use["litres_per_day"] is None:
            assert c.view["use_rate"] == "expected", d
        else:
            assert at - c.view["level_litres"] > 1.8 * STEP, d
            assert c.use["low"] <= 0.6 <= c.use["high"], d
        assert c.view["days_left"] == pytest.approx(left(c, 0.6), rel=0.6), d


@pytest.mark.parametrize("noise", [0.05, 0.25])
@pytest.mark.parametrize("seed", range(3))
def test_a_leak_with_the_cooker_off_is_still_found(noise, seed):
    run = simulate(
        60, use=6.2, boiler=0.6, boiler_varies_h=0.05, seed=seed, cfg=COOKER, start=1500,
        off=(25.3, 999), noise=noise, leak=lambda d: 5.0 * (d >= 40),
    )  # fmt: skip
    assert up(run) and 41 < up(run)[0] <= 50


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


def above(run) -> list[int]:
    return [d for d, c in run.items() if "oil.above_rating" in c.alerts]


@pytest.mark.parametrize("seed", range(6))
def test_an_early_leak_learned_as_the_usual_draw_is_told_against_the_rating(seed):
    """Rated 7.3 for a true 5.6, with a leak of 3 L a day from day 10. The 8.6 it learns is
    too close to the rating to be a rise, but it is above it."""
    run = simulate(60, seed=seed, cfg=rated(7.3), start=2500, leak=lambda d: 3.0 * (d >= 10))
    days = above(run)
    assert up(run) or days
    if not up(run):
        assert days[0] <= 50 and days == list(range(days[0], 61))
        text = run[days[0]].alerts["oil.above_rating"]
        assert "seems to go to the range cooker, more than the rated 7.3 L" in text
        assert "for a leak" in text


def test_the_rating_alert_does_not_come_and_go():
    """It comes at 1.1 L above a rating of 7.3 and goes at half that, over a restart too."""
    tank = Tank(days=[TankDay(d, 2000.0 - d, 2.0, True) for d in range(30)])
    view = {"shares": {"other_rated_litres_per_day": 7.3, "other_name": "Range cooker"}}

    def told(usual: float) -> bool:
        tank.draw = Draw(usual, usual - 1, usual + 1, usual)
        return tank._above_rating(view) is not None

    assert [told(x) for x in (8.2, 8.5, 8.2)] == [False, True, True]
    tank = Tank.restore(json.loads(json.dumps(tank.dump())))
    assert [told(x) for x in (8.0, 7.7, 8.2)] == [True, False, False]


@pytest.mark.parametrize("seed", range(4))
@pytest.mark.parametrize("litres", [5.6, 7.3])
def test_a_draw_within_its_rating_says_nothing(litres, seed):
    assert not above(simulate(80, seed=seed, cfg=rated(litres), start=2500, varies=1.0))


def test_nothing_is_said_about_the_rating_while_oil_is_unexplained():
    run = simulate(90, cfg=rated(5.6), start=3500, leak=lambda d: 5.0 * (d >= 45))
    assert up(run) and not set(up(run)) & set(above(run))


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


@pytest.mark.parametrize("seed", range(4))
@pytest.mark.parametrize(("litres", "way"), [(-60, "down"), (60, "up")])
def test_a_pending_step_says_which_way_it_went(litres, way, seed):
    run = simulate(30, start=2000, cfg=COOKER, added=(20.4, litres), seed=seed)
    for c in run.values():
        assert c.use["step_direction"] == (way if c.use["step_pending"] else None)
    assert any(c.use["step_pending"] for c in run.values())


def test_low_oil_after_a_rise_is_not_worded_as_a_fall():
    runs = [
        simulate(26, start=start, cfg=COOKER, added=(20.4, 60), seed=seed)
        for start in (265, 275, 285)
        for seed in range(4)
    ]
    low = [c for run in runs for c in run.values() if "oil.low" in c.alerts]
    rises = [c for c in low if c.use["step_direction"] == "up"]
    assert any(c.view["days_left"] >= 21 for c in rises)  # when a fall gets the softer words
    assert not any("fell faster" in c.alerts["oil.low"] for c in rises)


def test_a_line_through_single_days_is_not_taken_for_use_with_everything_off(monkeypatch):
    """The fit needs two days in one stretch, so this can't come from real levels."""
    # A refill every other day, no level on the days between, and nothing on.
    levels = {d: None if d % 2 else 900.0 for d in range(21)}
    days = [TankDay(FIRST + d, v, 1.0, True, v is not None, drawn=0.0) for d, v in levels.items()]
    tank = Tank(days=days)
    tank.weights = [(0.0, 0.0)]
    line = Line(50.0, 0.1, 0.0, 0.1, 100.0, 12, FIRST, FIRST + 19)
    monkeypatch.setattr("radiate.core.tank._line", lambda *_, **__: line)
    other = tank.other(COOKER, NOZZLE)
    assert other is not None and other.up is False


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


@pytest.mark.parametrize(
    ("key", "value", "field", "most"),
    [
        ("weights", [[T0, 1e300]], "weights", 1.0),
        ("weights", [[T0, -4]], "weights", 1.0),
        ("rise", [T0, -5.0, -9.0, 7.0, FIRST], "rise", 1000.0),
        ("rise", [T0, 1e300, 1e300, 1.0, FIRST], "rise", 1000.0),
        ("draw", [-5.0, 1e200, 1e200, -1.0], "draw", 1000.0),
        ("last_use", [1e200, -5, 1e200, 9, 50, FIRST, FIRST + 9], "last_use", 1000.0),
    ],
)
def test_a_saved_figure_out_of_range_is_brought_into_it(key, value, field, most):
    tank = Tank(days=[TankDay(FIRST + i, 900 - 7.6 * i, 1.2, True) for i in range(20)])
    again = Tank.restore({**tank.dump(), key: value})
    found = getattr(again, field)
    if field == "weights":
        numbers = [w for _, w in found]
    elif field == "rise":
        numbers = [found.full, found.extra, found.weight]
    else:
        numbers = [
            v
            for k in ("mid", "low", "high", "usual", "rate")
            if (v := getattr(found, k, None)) is not None
        ]
    assert numbers and all(0 <= v <= most for v in numbers)
    assert again.days == tank.days


@pytest.mark.parametrize("at", [1e18, -1e18])
@pytest.mark.parametrize("path", [("first_at",), ("level_at",), ("readings", -1, 0)])
def test_a_saved_time_out_of_range_does_not_stop_the_tank(path, at):
    """Nor a refill's. What can't be placed in time is left out, and the days are kept."""
    kept = {}

    def each(tank, s, now, view, history):
        kept.update(saved=json.loads(json.dumps(tank.dump())), now=now, history=list(history))

    simulate(30, start=2500, cfg=COOKER, added=(20.4, 900.0), each=each)
    saved, now = kept["saved"], kept["now"]
    assert saved["refills"]
    saved["refills"][0][0] = at
    *parents, last = path
    at_fault = saved
    for key in parents:
        at_fault = at_fault[key]
    at_fault[last] = at
    tank = Tank.restore(saved)
    assert len(tank.days) == 30 and tank.refills == []
    tank.follow(1.0, NOZZLE, now + 60)
    tank.report(1100.0, now + 60, now + 60, "sensor.oil", COOKER)
    iso = partial(local_iso, timezone="Europe/London")
    view = tank.view(now + 90, kept["history"], NOZZLE, iso, COOKER)
    assert view["measured_use"]["litres_per_day"] == pytest.approx(7.6, abs=1.5)
    assert view["measured_since"] >= "2026"
