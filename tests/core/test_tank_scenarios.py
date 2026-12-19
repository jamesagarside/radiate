"""The oil tank model over weeks of simulated readings: refills, drops, sensor faults,
outages, leaks and a wrong clock (radiate.core.tank)."""

from __future__ import annotations

import json
import random
from collections.abc import Callable
from dataclasses import dataclass, replace

import pytest

from radiate.core.tank import EPOCH_DAY, Tank, TankDay
from radiate.core.types import Appliance, TankConfig

DAY = 86400.0
H = 3600.0
FIRST = 739_900  # the first day's label
T0 = (FIRST - EPOCH_DAY) * DAY
STEP = 22.2  # litres in a centimetre
NOZZLE = 1.64
RANGE = Appliance("range_cooker", "Range cooker")
COOKER = TankConfig(appliances=(RANGE,))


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
    added: tuple[float, float] | list[tuple[float, float]] = (),  # (day, litres)
    outage: tuple[float, float] | None = None,  # (from day, to day)
    wrong: tuple[float, float, float] | None = None,  # (from day, to day, litres shown)
    first: float = 0.0,  # the day of the first reading
    varies: float = 0.0,  # standard deviation of the other use, litres a day
    boiler_varies_h: float = 0.35,
    nozzle: float | None = NOZZLE,
    noise: float = 0.25,  # of the sender, in steps
    frozen: tuple[float, float] | None = None,  # (from day, to day): it repeats one level
    upgraded: float | None = None,  # the day 1.2's saved state was restored
    off: tuple[float, float] | None = None,  # (from day, to day): the other use stops
    told: tuple[float, float] | None = None,  # when Radiate is told so; None: at once
    leak: Callable[[int], float] = lambda d: 0.0,  # litres a day besides
    each: Callable[[Tank, dict, float, dict, list[dict]], None] | None = None,  # at a close
) -> dict[int, Closed]:
    """Days from 1, as they close. The sender reads every half hour to a whole centimetre,
    and Home Assistant repeats it every 15 minutes, for 21 days at the most."""
    rng = random.Random(seed)
    cfg = cfg or TankConfig()
    tank, history, out, litres, shown = Tank(), [], {}, start, None
    phase = rng.random() * STEP
    changes = [added] if isinstance(added, tuple) and added else list(added)
    midnights: list[float] = []  # what 1.2 saved as each day's level
    told = told or off
    for d in range(days):
        hours = max(0.0, rng.gauss(boiler / NOZZLE, boiler_varies_h)) if boiler else 0.0
        other = (use(d) if callable(use) else use) - boiler + rng.gauss(0, varies)
        for q in range(96):
            x, t = d + q / 96, T0 + (d + q / 96) * DAY
            taken = 0.0 if off and off[0] <= x < off[1] else other
            litres = max(0.0, litres - max(0.0, hours * NOZZLE + taken + leak(d)) / 96)
            litres += sum(v for at, v in changes if x <= at < x + 1 / 96)
            if x < first or (outage and outage[0] <= x < outage[1]):
                shown = None
                continue
            if upgraded is not None and x <= upgraded < x + 1 / 96:
                tank = Tank.restore(saved_by_1_2(tank, midnights))
            stuck = frozen and frozen[0] <= x < frozen[1] and shown is not None
            if stuck and x - frozen[0] > 21:
                continue
            if (q % 2 == 0 and not stuck) or shown is None:
                shown = round((litres + phase) / STEP + rng.gauss(0, noise)) * STEP - phase
                if wrong and wrong[0] <= x < wrong[1]:
                    shown = wrong[2]
            tank.follow(0.0 if told and told[0] <= x < told[1] else 1.0, nozzle, t)
            tank.report(max(0.0, shown), t, t, "sensor.oil", cfg)
        now = T0 + (d + 1) * DAY
        midnights.append(shown if shown is not None else litres)
        s = summary(FIRST + d, hours)
        history = [*history, s][-7:]
        tank.close_day(s, now, cfg)
        view = tank.view(now, history, nozzle, str, cfg)
        alerts = {a.code: a.message for a in tank.alerts(view, now)}
        if each is not None:
            each(tank, s, now, view, history)
        out[d + 1] = Closed(litres, json.loads(json.dumps(view)), alerts)
    return out


def saved_by_1_2(tank: Tank, levels: list[float]) -> dict:
    return {
        "readings": [list(v) for v in tank.readings],
        "source": tank.source,
        "first_at": tank.first_at,
        "days": [
            [d.day, v, d.firing_h, d.whole, d.jump] for d, v in zip(tank.days, levels, strict=True)
        ],
        "refills": [[j.at, j.before, j.after] for j in tank.refills],
        "refilled": tank.jumped,
    }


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


@pytest.mark.parametrize("seed", range(3))
def test_a_level_stuck_from_the_start_is_noticed_once_the_boiler_should_have_moved_it(seed):
    run = simulate(20, boiler=3.0, wrong=(0.0, 99, 846.0), seed=seed)
    late = [
        d for d, c in run.items() if "by much less" in c.alerts.get("oil.accounting_mismatch", "")
    ]
    assert late and late[0] <= 12


# --- a rate that changes ----------------------------------------------------------------


@pytest.mark.parametrize("cfg", [TankConfig(), COOKER])
def test_a_leak_is_in_the_range_within_days_and_raises_an_alert(cfg):
    run = simulate(60, use=lambda d: 7.6 + 30 * (d >= 20), start=2500, cfg=cfg)
    up = [d for d, c in run.items() if "oil.unexplained" in c.alerts]
    assert 21 <= up[0] <= 25
    assert up == list(range(up[0], 61))  # it goes on, and so does the alert
    assert run[24].use["status"] == "provisional" and run[24].use["trend"] == "up"
    for d in range(26, 61):
        c = run[d]
        assert c.use["low"] <= 37.6 <= c.use["high"] + 1, d
        assert c.view["days_left_low"] <= left(c, 37.6) + 2, d
    assert "for a leak" in run[30].alerts["oil.unexplained"]


def test_a_doubled_use_is_in_the_range():
    run = simulate(48, use=lambda d: 5 + 5 * (d >= 20), start=1500)
    for d in range(25, 49):
        assert run[d].use["high"] >= 9.4, d
    assert run[32].view["days_left"] == pytest.approx(left(run[32], 10), rel=0.15)


@pytest.mark.parametrize("seed", range(3))
def test_a_slow_leak_shows_through_a_named_appliance(seed):
    run = simulate(60, use=lambda d: 7.6 + 3 * (d >= 30), start=2500, cfg=COOKER, seed=seed)
    up = [d for d, c in run.items() if "oil.unexplained" in c.alerts]
    assert up and 31 <= up[0] <= 42 and up[-1] == 60
    assert run[up[0]].alerts["oil.unexplained"].startswith("The oil tank is losing about")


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
    text["days"] = [[d, str(lv), str(h), *rest] for d, lv, h, *rest in reversed(good["days"])]
    again = Tank.restore(text)
    assert again == tank
    again.alerts(again.view(T0 + 4 * DAY, [], NOZZLE, str), T0 + 4 * DAY)
    twice = Tank.restore({**good, "days": good["days"] + good["days"][-1:]})
    assert len(twice.days) == 4
    twice.view(T0 + 4 * DAY, [], NOZZLE, str)
    for bad in ({"level": "full"}, {"level_at": float("nan")}, {"days": [[1, 2]]}, {"rise": "x"}):
        assert Tank.restore({**good, **bad}) == Tank()


def test_day_levels_saved_by_1_2_only_seed_the_first_rate():
    """1.2 saved a median at midnight, up to a sensor step out. These are a house's, at a
    true 7.6 L a day."""
    levels = [1034, 1034, 1034, 1034, 1012, 1012, 1012, 1012, 989, 989, 989]
    days = [[FIRST + i, v, 1.2, True, False] for i, v in enumerate(levels)]
    now = T0 + 11 * DAY
    saved = {"readings": [[now - i * H, 967.0] for i in (3, 2, 1)], "first_at": T0, "days": days}
    tank = Tank.restore(saved)
    use = tank.view(now, [summary(1, 1.2)], NOZZLE, str)["measured_use"]
    assert use["status"] == "provisional" and use["carried"] is True
    assert use["low"] < 7.6 < use["high"]
    assert tank.days[0] == TankDay(FIRST, None, 1.2, True)  # the hours are good
    short = [1056, 1034, 1034, 1012, 1023, 1012]  # another week of it: under two steps
    days = [[FIRST + i, v, 1.2, True, False] for i, v in enumerate(short)]
    use = Tank.restore({**saved, "days": days}).view(now, [], NOZZLE, str)["measured_use"]
    assert use["low"] < 7.6 < use["high"]
    days = [[FIRST + i, 1034, 1.2, True, False] for i in range(4)]
    few = Tank.restore({**saved, "days": days})
    assert few.view(now, [], NOZZLE, str)["measured_use"]["litres_per_day"] is None


# --- no figure from the boiler alone when something else burns oil too ----------------------


@pytest.mark.parametrize("seed", range(4))
def test_with_another_appliance_the_boilers_rate_only_gives_the_high_figure(seed):
    run = simulate(7, cfg=COOKER, seed=seed)
    for d in (1, 2, 3):
        v = run[d].view
        assert v["days_left"] is None and v["days_left_low"] is None
        assert v["use_rate"] is None and v["use_litres_per_day"] is None
        assert v["days_left_high"] >= left(run[d], 2.6)
    assert run[7].view["use_rate"] == "measured"
    assert simulate(2)[2].view["use_rate"] == "nozzle"  # none named: the boiler's rate


def test_the_high_figure_alone_can_say_that_oil_is_low():
    low = simulate(2, cfg=COOKER, start=30)[2]
    assert low.view["days_left"] is None and low.view["days_left_high"] < 21
    assert "at most" in low.alerts["oil.low"]
    assert "oil.low" not in simulate(2, cfg=COOKER, start=900)[2].alerts


@pytest.mark.parametrize("seed", range(6))
@pytest.mark.parametrize("cfg", [TankConfig(), COOKER])
def test_an_upgrade_from_1_2_keeps_a_rate(seed, cfg):
    run = simulate(26, cfg=cfg, seed=seed, upgraded=11.5)
    for d in range(12, 27):
        c = run[d]
        assert c.view["use_rate"] == "measured"
        assert c.view["days_left"] == pytest.approx(left(c, 7.6), rel=0.4), d
        assert c.view["days_left_low"] <= left(c, 7.6) + 2
        assert (c.view["days_left_high"] or 1e9) >= left(c, 7.6) - 2
    assert run[12].use["status"] == "provisional"
    assert run[26].use["status"] == "measured" and run[26].use["carried"] is False


def test_an_upgrade_keeps_the_low_oil_alert():
    run = simulate(15, start=230, cfg=COOKER, upgraded=11.5)
    assert all("oil.low" in run[d].alerts for d in range(12, 16))


# --- a sender that repeats one level -------------------------------------------------------


@pytest.mark.parametrize("seed", range(6))
@pytest.mark.parametrize("boiler", [2.0, 0.6])
def test_a_frozen_sender_that_stays_available_goes_stale_in_days(seed, boiler):
    run = simulate(46, start=345, cfg=COOKER, seed=seed, boiler=boiler, frozen=(20.0, 99))
    stale = [d for d, c in run.items() if "oil.level_stale" in c.alerts]
    assert stale and 25 <= stale[0] <= 29 and stale == list(range(stale[0], 47))
    assert "hasn't changed" in run[stale[0]].alerts["oil.level_stale"]
    for d in range(20, 47):
        c = run[d]
        assert c.use["litres_per_day"] >= 6.8, d  # standing still isn't slow use
        if d >= stale[0]:
            assert c.view["stale"] is True
            assert c.view["days_left"] <= left(c, 7.6) + 4, d
    low = [d for d, c in run.items() if "oil.low" in c.alerts]
    assert low and low[0] <= 29


@pytest.mark.parametrize("seed", range(4))
def test_a_frozen_sender_that_comes_back_carries_on(seed):
    run = simulate(45, start=1500, cfg=COOKER, seed=seed, frozen=(20.0, 34.0))
    assert run[33].view["stale"] is True
    for d in range(35, 46):
        assert run[d].view["drops"] == []
        assert run[d].view["days_left"] == pytest.approx(left(run[d], 7.6), rel=0.12), d
    assert "oil.level_stale" not in run[36].alerts


@pytest.mark.parametrize("noise", [0.0, 0.25])
@pytest.mark.parametrize(("use", "boiler"), [(7.6, 2.0), (2.0, 0.6), (20.0, 12.0)])
def test_a_level_between_two_steps_is_not_frozen(noise, use, boiler):
    for seed in range(3):
        run = simulate(60, use, boiler, start=2400, cfg=COOKER, seed=seed, noise=noise)
        assert not any("oil.level_stale" in c.alerts for c in run.values())
        assert run[60].use["litres_per_day"] == pytest.approx(use, rel=0.15)


def test_use_that_falls_is_still_learned_from_a_sender_without_flicker():
    """Each step takes 11 days at the new rate, longer than two took at the old one."""
    run = simulate(90, lambda d: 8.0 if d < 25 else 2.0, 0.6, start=2400, noise=0.0)
    assert run[90].use["litres_per_day"] == pytest.approx(2, abs=0.6)


# --- one-off changes too small to be a refill or a drop --------------------------------------


@pytest.mark.parametrize("seed", range(6))
@pytest.mark.parametrize("at", [20.1, 20.4, 20.9])
@pytest.mark.parametrize("litres", [-140, -100, -50, 40, 70, 120, 190])
def test_a_one_off_step_is_not_a_change_of_rate(litres, at, seed):
    run = simulate(40, added=(at, litres), cfg=COOKER, seed=seed)
    for c in run.values():
        assert "oil.unexplained" not in c.alerts
        # It may be a leak until the next days tell.
        assert "oil.low" not in c.alerts or c.use["step_pending"]
    for d in range(22, 41):  # the level itself is a day's mean
        c = run[d]
        assert c.view["days_left"] == pytest.approx(left(c, 7.6), rel=0.16), d
    assert run[40].use["status"] == "measured"


# --- after a change of rate -------------------------------------------------------------


@pytest.mark.parametrize("more", [3, 30])
def test_the_range_holds_the_new_rate_until_the_window_is_past_the_change(more):
    held = total = 0
    for seed in range(8):
        run = simulate(52, lambda d: 7.6 + more * (d >= 20), start=2600, cfg=COOKER, seed=seed)
        for d in range(32, 53):
            total += 1
            held += run[d].use["low"] <= 7.6 + more <= run[d].use["high"]
    assert held >= 0.9 * total  # a 95 % range, and one run's days are much alike


# --- a delivery and a loss within days ------------------------------------------------------


@pytest.mark.parametrize("seed", range(4))
@pytest.mark.parametrize("first", [600, -600])
def test_a_delivery_and_a_loss_within_days_are_both_kept(first, seed):
    run = simulate(30, start=1400, added=[(20.4, first), (22.4, -first)], seed=seed)
    end = run[30].view
    assert len(end["refills"]) == 1 and len(end["drops"]) == 1
    assert "oil.sudden_drop" in run[23 if first > 0 else 21].alerts
    assert run[30].use["litres_per_day"] == pytest.approx(7.5, abs=0.6)


def test_a_rise_in_other_use_has_to_last_two_days():
    cfg = COOKER
    tank = Tank()
    view = simulate(1, cfg=cfg)[1].view
    view["shares"] |= {
        "other_recent_litres_per_day": 9.0,
        "other_usual_litres_per_day": 5.0,
        "other_up": True,
    }

    def codes(day: int, up: bool = True) -> list[str]:
        tank.days = [TankDay(day, 900.0, 1.0, True)]
        view["shares"]["other_up"] = up
        return [a.code for a in tank.alerts(view, T0) if a.code == "oil.unexplained"]

    assert codes(FIRST) == [] and codes(FIRST) == []  # the same day, however many ticks
    assert codes(FIRST + 1, up=False) == []
    assert codes(FIRST + 2) == []
    assert codes(FIRST + 3) == ["oil.unexplained"]


@pytest.mark.parametrize(("noise", "seed"), [(0.02, 5), (0.05, 1), (0.05, 37)])
def test_slow_use_with_a_quiet_sender_is_always_worked_out(noise, seed):
    """On some closes the rate since a change came out the same as the usual one."""
    run = simulate(90, 2.0, boiler=1.0, seed=seed, noise=noise, cfg=COOKER)
    assert run[90].use["low"] <= 2.0 <= run[90].use["high"]


@pytest.mark.parametrize("seed", range(8))
def test_a_leak_that_may_be_a_one_off_still_warns_of_low_oil(seed):
    """30 L a day from day 20, with 8 days of oil left at that rate."""
    run = simulate(26, lambda d: 7.6 + 30 * (d >= 20), start=452, seed=seed, cfg=COOKER)
    for d in range(21, 27):
        low = run[d].view["days_left_low"]
        assert ("oil.low" in run[d].alerts) or low >= 21, (d, low)
    pending = [d for d in range(21, 27) if run[d].use["step_pending"]]
    assert pending and "oil.low" in run[pending[-1]].alerts
    assert str(run[pending[-1]].view["days_left_low"]) in run[pending[-1]].alerts["oil.low"]


@pytest.mark.parametrize("seed", range(6))
def test_a_rating_that_is_too_low_raises_nothing_while_the_draw_is_learned(seed):
    """Until then the rating is all there is, and a label is no measurement."""
    low = TankConfig(appliances=(replace(RANGE, rated_lpd=4.6),))
    run = simulate(30, varies=1.0, start=1500, cfg=low, seed=seed)
    assert not [d for d, c in run.items() if "oil.unexplained" in c.alerts]


@pytest.mark.parametrize("rated", [4.6, 5.7, 7.3])
@pytest.mark.parametrize("seed", range(3))
def test_a_large_leak_on_a_new_install_is_found_within_a_week(rated, seed):
    cfg = TankConfig(appliances=(replace(RANGE, rated_lpd=rated),))
    run = simulate(16, start=1500, cfg=cfg, seed=seed, leak=lambda d: 30.0 * (d >= 8))
    up = [d for d, c in run.items() if "oil.unexplained" in c.alerts]
    assert up and 8 < up[0] <= 15
