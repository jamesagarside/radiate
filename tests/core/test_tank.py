"""The oil tank model (radiate.core.tank): level, refills, measured use, days left, the
boiler's share, the burn rate and alerts."""

from __future__ import annotations

import random
import time

import pytest

from radiate.core.tank import (
    DAYS_KEPT,
    FIT_MIN_DAYS,
    JUMP_HOLD_S,
    MIN_READINGS,
    READINGS_MAX,
    STALE_S,
    WINDOW_S,
    Tank,
    TankDay,
    Use,
    limits,
    recent_firing_hours,
)
from radiate.core.types import Appliance, TankConfig

H = 3600.0
DAY = 86400.0
T0 = 1_796_000_000.0  # a wall-clock time; only differences matter
STEP = 22.0  # the reference sender's 1 cm
CFG = TankConfig()


def iso(t: float) -> str:
    return f"t{t - T0:+.0f}"


def summary(day: int, hours: float, store_h: float = 0.0, **kw) -> dict:
    """An accounting summary with what the tank reads from it."""
    s = {
        "day": day,
        "partial": False,
        "basis": "firing",
        "burner_hours": hours,
        "burner": {"metered": True, "store_hours": store_h},
    }
    s.update(kw)
    return s


def feed(tank: Tank, values: list[float], start: float, step: float = 0.5 * H) -> float:
    t = start
    for v in values:
        tank.report(v, t, t, "sensor.oil_tank_litres")
        t += step
    return t


def levels(tank: Tank, values: list[float | None], hours: list[float] | None = None) -> None:
    """Closed days with these levels, from day 1000, fully metered at `hours` each."""
    hours = hours or [1.0] * len(values)
    tank.days = [
        TankDay(1000 + i, v, h, True) for i, (v, h) in enumerate(zip(values, hours, strict=True))
    ]


def codes(tank: Tank, view: dict, now: float) -> list[str]:
    return [r.code for r in tank.alerts(view, now)]


# --- readings and the level ---------------------------------------------------------


def test_wild_readings_do_not_move_the_level():
    # The reference sender on its first evening: 2034 and 2212 among readings near 1034.
    tank = Tank()
    end = feed(tank, [868, 863, 856, 2034, 2212, 1034, 1056, 1034, 1034], T0)
    tank.report(1034, end, end, None)
    view = tank.view(end, [], 0.6, iso)
    assert 1034 <= view["level_litres"] <= 1041
    assert view["noisy_readings"] == 5  # 856 to 868 as well as 2034 and 2212
    assert view["refills"] == []


def test_the_level_is_weighted_by_time_not_by_readings():
    # 19 December: five readings of 989 in 7 hours, then 967 for 17 hours in two.
    tank = Tank()
    feed(tank, [989, 988.9, 989, 988.9, 989], T0, 7 * H / 5)
    tank.report(967, T0 + 7 * H, T0 + 7 * H, None)
    tank.report(967, T0 + 24 * H, T0 + 24 * H, None)
    assert tank.level == pytest.approx((7 * 989 + 17 * 967) / 24, abs=0.1)


def test_too_few_readings_give_no_level():
    tank = Tank()
    feed(tank, [1034, 1036], T0)
    view = tank.view(T0 + H, [], 0.6, iso)
    assert view["level_litres"] is None and view["stale"] is True


def test_a_newer_repeat_is_taken_and_an_old_or_implausible_reading_is_not():
    tank = Tank()
    assert tank.report(1034, T0, T0, None)
    assert not tank.report(1034, T0, T0 + 900, None)  # the same reading again
    assert tank.report(1034, T0 + 900, T0 + 900, None)  # the same level, measured later
    assert not tank.report(1030, T0 + 60, T0 + 900, None)  # older than the last
    assert not tank.report(-5, T0 + 960, T0 + 1800, None)
    assert not tank.report(float("nan"), T0 + 960, T0 + 1800, None)
    fresh = Tank()
    assert not fresh.report(1034, T0 - WINDOW_S - 1, T0, None)  # no backfill
    assert len(tank.readings) == 2


def test_a_reading_from_the_future_counts_as_now():
    tank = Tank()
    tank.report(1000, T0 + 3600, T0, None)
    assert tank.readings[-1][0] == T0


def test_a_level_unchanged_for_30_hours_stays_and_is_not_stale():
    tank = Tank()
    end = feed(tank, [967] * 121, T0, 0.25 * H) - 0.25 * H
    assert end == T0 + 30 * H
    view = tank.view(end, [], None, iso)
    assert view["level_litres"] == 967 and view["stale"] is False
    assert len(tank.readings) < 100  # the window, not all of it


def test_the_last_level_is_kept_and_marked_stale_when_readings_stop():
    tank = Tank()
    end = feed(tank, [1000, 1000, 1000], T0)
    assert tank.view(end + STALE_S / 2, [], None, iso)["stale"] is False
    view = tank.view(end + 30 * H, [], None, iso)
    assert view["level_litres"] == 1000 and view["stale"] is True
    tank.close_day(summary(1, 1.0), end + 30 * H)
    assert tank.days[-1].level is None  # a stale level is not that day's
    # One reading after the gap brings it back.
    tank.report(978, end + 30 * H, end + 30 * H, None)
    view = tank.view(end + 30 * H, [], None, iso)
    assert view["level_litres"] == 1000 and view["stale"] is False


def test_forgetting_the_entity_drops_the_level_and_keeps_the_history():
    tank = Tank()
    feed(tank, [1000, 1000, 1000], T0)
    tank.forget()
    view = tank.view(T0 + H, [], None, iso)
    assert view["measured_since"] == iso(T0)
    assert view["level_litres"] is None
    assert view["source"] is None


def test_the_sensor_step_is_learned_or_configured():
    tank = Tank()
    assert tank.resolution(CFG) == 22.0  # nothing seen yet
    feed(tank, [1034, 1012, 1012, 1034, 990, 967], T0)
    assert tank.resolution(CFG) == 22.0
    feed(tank, [962], T0 + 4 * H)
    assert tank.resolution(CFG) == 5.0
    assert tank.resolution(TankConfig(resolution_l=10)) == 10.0


def test_thresholds_scale_with_the_tank_and_the_sensor():
    ref = limits(CFG)
    assert (ref.noise, ref.refill, ref.agree) == (150, 200, 60)
    big = limits(TankConfig(capacity_l=5300))
    assert (big.noise, big.refill, big.agree) == (300, 400, 60)
    # Never within the sensor's own flicker.
    small = limits(TankConfig(capacity_l=600, resolution_l=44))
    assert (small.noise, small.refill, small.agree) == (132, 176, 120)


# --- refills and sudden drops ---------------------------------------------------------


def test_high_readings_that_agree_and_hold_are_a_refill():
    tank = Tank()
    t = feed(tank, [600, 602, 598, 600], T0)
    feed(tank, [1800, 1810, 1795, 1800, 1800, 1800], t)
    assert tank.refills == [] and tank.level == pytest.approx(600, abs=1)  # 2.5 hours in
    tank.report(1800, t + JUMP_HOLD_S, t + JUMP_HOLD_S, None)
    (r,) = tank.refills
    assert r.at == t and r.before == pytest.approx(600, abs=1) and r.after == 1800
    assert tank.level == pytest.approx(1800, abs=3)  # the window restarted at the new level
    last = tank.view(t + 4 * H, [], None, iso)["last_refill"]
    assert last["added_litres"] == pytest.approx(1200, abs=1)


def test_a_wild_reading_repeated_by_the_heartbeat_is_not_a_refill():
    tank = Tank()
    t = feed(tank, [1034] * 20, T0)
    t = feed(tank, [2212] * 8, t, 0.25 * H)  # two hours of the same wild reading
    feed(tank, [1034] * 4, t)
    assert tank.refills == [] and tank.level == 1034


def test_high_readings_that_disagree_are_not_a_refill():
    tank = Tank()
    t = feed(tank, [1034, 1034, 1056, 1034], T0)
    feed(tank, [2034, 2212, 1500] * 4, t)
    assert tank.refills == []
    assert 1034 <= tank.level <= 1056


def test_a_refill_while_readings_were_away_is_found():
    tank = Tank()
    t = feed(tank, [300] * 4, T0) + 48 * H
    feed(tank, [2200] * 8, t)
    assert tank.refills[0].before == 300 and tank.level == 2200


def test_a_sudden_drop_is_recorded_and_raises_an_alert_for_three_days():
    tank = Tank()
    t = feed(tank, [1200] * 60, T0)
    end = feed(tank, [900] * 8, t)
    assert tank.drops[0].before == 1200 and tank.level == 900
    view = tank.view(end, [], None, iso)
    assert view["last_drop"]["lost_litres"] == 300
    assert codes(tank, view, end) == ["oil.sudden_drop"]
    assert "oil.sudden_drop" not in codes(tank, view, end + 4 * DAY)
    feed(tank, [2000] * 8, end)
    assert codes(tank, tank.view(end + 4 * H, [], None, iso), end + 4 * H) == []


def test_wild_first_readings_are_not_a_sudden_drop():
    tank = Tank()
    t = feed(tank, [2212] * 3, T0)
    feed(tank, [1034] * 8, t)
    assert tank.drops == [] and tank.level == 1034


# --- measured use ----------------------------------------------------------------------


def test_measured_use_needs_three_days_and_a_fall_clear_of_the_sensor_step():
    tank = Tank()
    levels(tank, [1000, 980, 960])
    assert tank.use(CFG).status == "waiting"
    levels(tank, [1000, 997, 994, 991, 988])
    assert tank.use(CFG).status == "waiting"  # 12 L: under two steps, and a range as wide
    levels(tank, [1000, 988, 976, 964])
    use = tank.use(CFG)
    assert use.status == "provisional" and use.rate == 12
    assert use.low == pytest.approx(9.2, abs=0.1)  # half a step over 3 days or so
    assert use.high == pytest.approx(14.8, abs=0.1)
    assert (use.days, use.drop_l) == (3, 36)


def test_measured_use_is_measured_from_five_steps():
    tank = Tank()
    levels(tank, [1000 - 10 * i for i in range(12)])
    use = tank.use(CFG)
    assert use.status == "measured" and use.rate == 10


def test_measured_use_ignores_whether_days_were_metered_and_an_odd_level_widens_it():
    tank = Tank()
    levels(tank, [1000 - 10 * i for i in range(12)])
    for i in (2, 5, 6):
        tank.days[i] = TankDay(1000 + i, tank.days[i].level, None, False)
    tank.days[4].level = None
    before = tank.use(CFG)
    assert before.rate == pytest.approx(10)
    tank.days[8].level -= 40
    use = tank.use(CFG)
    assert use.rate == pytest.approx(10, abs=1.5)
    assert use.high - use.low > 1.5 * (before.high - before.low)


def test_measured_use_goes_through_a_refill_and_looks_back_28_days():
    tank = Tank()
    levels(tank, [500 - 10 * i for i in range(5)] + [2000 - 10 * i for i in range(10)])
    tank.days[5].jump = True
    use = tank.use(CFG)
    assert use.rate == 10 and use.first_day == 1000 and use.days == 4 + 9
    levels(tank, [2500 - 40 * i for i in range(20)] + [1740 - 5 * i for i in range(29)])
    use = tank.use(CFG)
    assert use.rate == 5 and use.days == 28


def test_a_wandering_level_widens_the_range():
    steady, wandering = Tank(), Tank()
    cfg = TankConfig(resolution_l=1)
    levels(steady, [1000 - 10 * i for i in range(12)])
    levels(wandering, [1000 - 10 * i + (15 if i % 2 else -15) for i in range(12)])
    a, b = steady.use(cfg), wandering.use(cfg)
    assert b.high - b.low > 5 * (a.high - a.low)


# --- days left ---------------------------------------------------------------------


def test_days_left_come_from_the_measured_fall_less_the_reserve():
    tank = Tank()
    levels(tank, [1077 - 7 * i for i in range(12)])
    tank.level, tank.level_at = 1000.0, T0
    view = tank.view(T0, [summary(d, 1.0) for d in range(7)], 1.6, iso, TankConfig(reserve_l=300))
    assert view["use_rate"] == "measured" and view["use_litres_per_day"] == 7
    assert view["days_left"] == 100  # (1000 - 300) / 7
    assert view["days_left_low"] == 88 and view["days_left_high"] == 115
    assert view["reserve_litres"] == 300


def test_days_left_from_the_nozzle_rating_until_the_fall_is_measured():
    tank = Tank()
    feed(tank, [1000, 1000, 1000], T0)
    history = [summary(d, 3.0, 1.0) for d in range(7)]
    view = tank.view(T0 + 2 * H, history, 0.5, iso)
    assert view["use_litres_per_day"] == 2.0
    assert view["use_rate"] == "nozzle"
    assert view["use_days"] == 7
    assert view["days_left"] == 500
    assert view["days_left_low"] is None and view["days_left_high"] is None
    assert view["measured_use"]["litres_per_day"] is None


def test_no_days_left_from_a_boiler_estimate_the_tank_rules_out():
    # The boiler counted at 20 L a day, but the tank has hardly moved for ten days.
    tank = Tank()
    levels(tank, [1000 - i for i in range(11)], [10.0] * 11)
    tank.level = 990.0
    view = tank.view(T0, [summary(d, 10.0) for d in range(7)], 2.0, iso)
    assert view["measured_use"]["status"] == "waiting"
    assert view["days_left"] is None and view["use_rate"] is None
    assert view["mismatch"] == "slower"


def test_days_left_needs_a_rate():
    tank = Tank()
    feed(tank, [1000, 1000, 1000], T0)
    view = tank.view(T0 + 2 * H, [summary(1, 3.0)], None, iso)
    assert view["days_left"] is None
    assert view["use_rate"] is None


def test_recent_use_skips_partial_and_unmetered_days():
    history = [
        summary(1, 2.0),
        summary(2, 9.0, partial=True),
        summary(3, 9.0, basis="relay", burner={"metered": False}),
        summary(4, 4.0, 1.0),
    ]
    assert recent_firing_hours(history) == [2.0, 5.0]


def test_low_oil_alert_holds_until_there_is_clearly_more():
    tank = Tank()
    levels(tank, [400 - 10 * i for i in range(12)])
    low_at = tank.use(CFG).high

    def alerts(days: float) -> list[str]:
        tank.level = days * low_at
        return codes(tank, tank.view(T0, [], None, iso), T0)

    assert alerts(22) == []
    assert alerts(20) == ["oil.low"]
    assert alerts(22) == ["oil.low"]  # no flapping at the threshold
    assert alerts(25) == []


# --- the boiler's share ---------------------------------------------------------------


def test_the_share_the_boiler_does_not_explain():
    tank = Tank()
    levels(tank, [1076 - 7.6 * i for i in range(16)], [1.25] * 16)
    tank.days[6] = TankDay(1006, tank.days[6].level, None, False)  # not metered throughout
    tank.level = 960.0
    view = tank.view(T0, [], 1.6, iso)
    shares = view["shares"]
    assert shares["boiler_litres_per_day"] == 2.0
    assert shares["other_litres_per_day"] == 5.6
    assert shares["other_low"] == pytest.approx(4.9, abs=0.1)
    assert shares["other_high"] == pytest.approx(6.3, abs=0.1)
    assert shares["boiler_days"] == 15
    assert shares["boiler_ratio"] == 0.26 and shares["other_name"] is None
    assert view["mismatch"] == "faster"
    (alert,) = tank.alerts(view, T0)
    assert alert.code == "oil.accounting_mismatch"
    assert "8 L a day" in alert.message and "about 2 L" in alert.message
    assert "range cooker" in alert.message and "leak" in alert.message


def test_a_named_appliance_explains_the_share():
    tank = Tank()
    levels(tank, [1076 - 7.6 * i for i in range(16)], [1.25] * 16)
    view = tank.view(
        T0, [], 1.6, iso, TankConfig(appliances=(Appliance("range_cooker", "Range cooker"),))
    )
    assert view["shares"]["other_name"] == "Range cooker"
    assert view["mismatch"] == "faster"
    assert tank.alerts(view, T0) == []


def test_no_mismatch_when_the_boiler_explains_the_fall():
    tank = Tank()
    levels(tank, [1500 - 7 * i for i in range(29)], [4.0] * 29)
    for nozzle in (1.4, 1.75, 2.1):  # right, or out by a quarter or so
        assert tank.view(T0, [], nozzle, iso)["mismatch"] is None


# --- burn rate ---------------------------------------------------------------------


def burn(tank: Tank, days: int, lph: float, standing: float = 0.0, scale: float = 5.0) -> None:
    """Days whose firing hours vary, with levels as they stand at midday."""
    rng = random.Random(4)
    level, values, hours = 2500.0, [], []
    for _ in range(days):
        h = rng.uniform(0, 2 * scale)
        values.append(level - (h * lph + standing) / 2)
        hours.append(h)
        level -= h * lph + standing
    levels(tank, values, hours)


def test_the_burn_rate_waits_for_three_weeks():
    tank = Tank()
    assert tank.fit(CFG).status == "waiting"
    burn(tank, FIT_MIN_DAYS - 1, 1.6, scale=8)
    fit = tank.fit(CFG)
    assert fit.status == "learning" and fit.days == FIT_MIN_DAYS - 1
    assert fit.lph is None
    burn(tank, FIT_MIN_DAYS, 1.6, scale=10)
    assert tank.fit(CFG).status == "learned"


def test_the_burn_rate_leaves_out_what_another_appliance_draws():
    tank = Tank()
    burn(tank, 40, 1.6, standing=5.6, scale=6)
    fit = tank.fit(CFG)
    assert fit.status == "learned"
    assert fit.lph == pytest.approx(1.6, abs=0.01)
    assert fit.standing_lpd == pytest.approx(5.6, abs=0.05)
    view = tank.view(T0, [], 1.5, iso)
    assert view["burn_rate"]["ratio"] == round(fit.lph / 1.5, 3)
    assert view["burn_rate"]["standing_litres_per_day"] == pytest.approx(5.6, abs=0.05)


@pytest.mark.parametrize("kw", [{"partial": True}, {"basis": "mixed"}, {"burner": {}}])
def test_a_day_not_metered_throughout_is_left_out_and_the_run_goes_on(kw):
    tank = Tank()
    burn(tank, 40, 1.6, standing=3.0, scale=6)
    tank.close_day(summary(1040, 2.0, **kw), T0)
    bad = tank.days.pop()
    assert bad.whole is False and bad.firing_h is None
    tank.days[20] = TankDay(1020, tank.days[20].level, bad.firing_h, bad.whole)
    fit = tank.fit(CFG)
    assert fit.status == "learned" and fit.days == 39
    assert fit.lph == pytest.approx(1.6, abs=0.01)


def test_the_burn_rate_goes_on_through_a_refill():
    tank = Tank()
    burn(tank, 40, 1.6, scale=6)
    for d in tank.days[20:]:
        d.level += 1500
    tank.days[20].jump = True
    fit = tank.fit(CFG)
    assert fit.status == "learned" and fit.days == 40
    assert fit.lph == pytest.approx(1.6, abs=0.01)


def test_the_burn_rates_margin_allows_for_another_draw_that_varies():
    """Every learned rate is within its margin of the truth in nearly every run. Counting
    only the levels' scatter, about half were not."""
    learned = missed = 0
    for seed in range(60):
        rng = random.Random(seed)
        level, values, hours = 4000.0, [], []
        for _ in range(119):
            h = rng.uniform(0, 11)
            use = h * 1.64 + max(0.0, 5 + rng.gauss(0, 1.0))
            values.append(level - use / 2 + rng.gauss(0, 3))
            hours.append(h)
            level -= use
        tank = Tank()
        levels(tank, values, hours)
        fit = tank.fit(CFG)
        if fit.status == "learned":
            learned += 1
            missed += abs(fit.lph - 1.64) > fit.margin_lph
    assert learned >= 10
    assert missed <= 0.1 * learned


def test_the_learned_rate_stands_in_only_without_a_nozzle_rating():
    tank = Tank()
    burn(tank, 40, 1.6, standing=5.6, scale=6)
    tank.level, tank.level_at = 1000.0, T0
    hours = tank.days[-1].firing_h
    with_nozzle = tank.view(T0, [], 2.0, iso)["shares"]["boiler_litres_per_day"]
    without = tank.view(T0, [], None, iso)["shares"]["boiler_litres_per_day"]
    assert hours and without == pytest.approx(with_nozzle * 1.6 / 2.0, abs=0.02)


def test_days_all_alike_cannot_tell_the_burner_from_another_appliance():
    tank = Tank()
    levels(tank, [2000 - 10 * i for i in range(40)], [4.0] * 40)
    fit = tank.fit(CFG)
    assert fit.status == "learning" and fit.lph is None


def test_too_small_a_drop_is_still_learning():
    tank = Tank()
    burn(tank, 28, 1.6, scale=0.5)  # under 25 L in four weeks
    assert tank.fit(CFG).status == "learning"


def test_a_rate_no_burner_has_is_a_mismatch_and_says_so():
    tank = Tank()
    burn(tank, 40, 9.0, scale=3)
    fit = tank.fit(CFG, 1.6)
    assert fit.status == "mismatch" and fit.lph == pytest.approx(9.0, abs=0.1)
    # Even with the other appliance named, which silences `faster`.
    view = tank.view(
        T0, [], 1.6, iso, TankConfig(appliances=(Appliance("range_cooker", "Range cooker"),))
    )
    assert view["burn_rate"]["ratio"] is None
    (alert,) = tank.alerts(view, T0)
    assert alert.code == "oil.accounting_mismatch" and "nozzle rating" in alert.message
    assert tank.fit(CFG, 8.0).status == "learned"  # a big boiler


# --- the live pattern --------------------------------------------------------------


def replay(days: int, seed: int, cfg: TankConfig = CFG) -> list[tuple[dict, list[str]]]:
    """December 2026: the tank falls 7.6 L a day and the boiler burns 2.0 L of it. The
    sender shows whole centimetres (22 L), flickers between two of them, and Home
    Assistant repeats its last reading every 15 minutes. Radiate restarts on day 6, which
    is then partial. Gives (view, alert codes) as each day closes."""
    rng = random.Random(seed)
    tank, history, out, level, nozzle = Tank(), [], [], 1049.0, 1.64
    shown = level
    for d in range(1, days + 1):
        hours = max(0.1, rng.gauss(2.0 / nozzle, 0.6))
        start = T0 + (d - 1) * DAY
        for q in range(96):
            at = start + q * 900
            level -= (hours * nozzle + 5.6) / 96
            if q % 2 == 0:
                shown = round(level / STEP + rng.gauss(0, 0.35)) * STEP
            assert tank.report(shown, at, at, "sensor.oil_tank_litres", cfg)
        s = summary(1000 + d, hours * 0.65, hours * 0.35, partial=d == 6)
        history = [*history, s][-7:]
        if d == 6:
            tank = Tank.restore(tank.dump())
        now = start + DAY
        tank.close_day(s, now)
        view = tank.view(now, history, nozzle, iso, cfg)
        out.append((view, codes(tank, view, now)))
    return out


@pytest.mark.parametrize("seed", range(6))
def test_the_live_pattern(seed):
    days = replay(20, seed)
    for view, _ in days:
        use, bounds = view["use_litres_per_day"], view["measured_use"]
        assert view["stale"] is False and view["level_litres"] is not None
        if bounds["litres_per_day"] is not None:
            assert view["use_rate"] == "measured" and use == bounds["litres_per_day"]
    view, alerts = days[9]
    assert 5 <= view["measured_use"]["litres_per_day"] <= 10
    assert 95 <= view["days_left"] <= 195
    assert view["days_left_low"] < view["days_left"] < view["days_left_high"]
    assert view["shares"]["boiler_litres_per_day"] == pytest.approx(2.0, abs=0.6)
    assert alerts == ["oil.accounting_mismatch"]
    view, alerts = days[-1]
    assert view["measured_use"]["status"] == "measured"
    assert view["burn_rate"]["status"] == "learning" and view["burn_rate"]["days"] == 19
    assert alerts == ["oil.accounting_mismatch"]


def test_the_live_pattern_with_the_cooker_named():
    assert all(
        not a
        for _, a in replay(
            12, 1, TankConfig(appliances=(Appliance("range_cooker", "Range cooker"),))
        )
    )


# --- persistence -------------------------------------------------------------------


def test_dump_and_restore():
    tank = Tank()
    t = feed(tank, [1200] * 60, T0)
    t = feed(tank, [900] * 8, t)
    feed(tank, [1800] * 8, t)
    tank.close_day(summary(5, 2.0), t + 4 * H)
    assert tank.refills and tank.drops and tank.steps == []
    again = Tank.restore(tank.dump())
    assert again == tank


def test_restore_of_a_tank_saved_by_1_2_works_out_its_level():
    data = {
        "readings": [[T0, 989.0], [T0 + 7 * H, 967.0], [T0 + 24 * H, 967.0]],
        "source": "sensor.oil_tank_litres",
        "first_at": T0,
        "days": [[739930, 1012, 1.2, True, False]],
        "refills": [],
        "refilled": False,
    }
    tank = Tank.restore(data)
    assert tank.level == pytest.approx((7 * 989 + 17 * 967) / 24)
    # Its day levels were medians at midnight, so only the hours are kept.
    assert tank.days == [TankDay(739930, None, 1.2, True)]


def test_restore_of_unusable_data_is_an_empty_tank():
    assert Tank.restore(None) == Tank()
    assert Tank.restore({**Tank().dump(), "level": 1e30, "level_at": 5.0}) == Tank()
    assert Tank.restore({"readings": [["x"]]}) == Tank()


@pytest.mark.parametrize("at", [0, 6, 15])
def test_a_day_label_far_out_of_place_does_not_hold_up_the_figures(at):
    """A clock that was decades out, or a damaged save: working through every day between
    would stop the tick without an error to catch."""
    tank = Tank(days=[TankDay(i, 1000 - 7.6 * i, 1.2, True) for i in range(16)])
    tank.days[at].day = 10**30 if at else -(10**30)
    tank.days.sort(key=lambda d: d.day)
    began = time.perf_counter()
    tank.view(0.0, [], 1.64, str)
    assert time.perf_counter() - began < 1


def test_a_change_of_rate_by_nothing_is_not_the_boilers():
    tank = Tank(days=[TankDay(i, 1000 - 2 * i, 1.0, True) for i in range(30)])
    use = Use("measured", 2.0, 1.8, 2.2, 28, 56.0, 1, 29, trend="up", usual=2.0)
    assert tank._boiler_explains(use, 1.64) is None


def test_a_fast_sender_does_not_pile_up_readings():
    """Every 15 seconds for 30 hours, falling by 48 L a day, then a delivery."""
    tank, n = Tank(), 30 * 240
    for i in range(n):
        at = i * 15.0
        assert tank.report(1000 - at / 1800 + (900 if i % 97 == 0 and i else 0), at, at, "s")
        assert len(tank.readings) <= READINGS_MAX
    now = (n - 1) * 15.0
    assert tank.readings[-1][0] == now
    assert tank.readings[0][0] <= now - WINDOW_S + 600  # the window is still covered
    assert tank._covered(now) > 23.5 * 3600
    assert tank.level == pytest.approx(1000 - (now - WINDOW_S / 2) / 1800, abs=2)
    assert not tank.refills and not tank.drops
    for i in range(1, 4 * 240):
        tank.report(1900.0, now + i * 15.0, now + i * 15.0, "s")
    assert [r.after for r in tank.refills] == [1900]


def test_a_save_with_far_too_much_in_it_is_trimmed():
    saved = {
        **Tank().dump(),
        "first_at": 0.0,
        "level": 500.0,
        "level_at": 1e5 * 86400,
        "readings": [[i * 864.0 * 100, 500.0] for i in range(100_001)],
        "days": [[i, 1000 - i % 100, 1.0, True, False, False] for i in range(100_000)],
        "steps": [22.0] * 100_000,
        "refills": [[float(i), 1.0, 900.0, i, True] for i in range(100_000)],
        "drops": [[float(i), 900.0, 1.0, i, True] for i in range(100_000)],
    }
    tank = Tank.restore(saved)
    assert [d.day for d in tank.days] == list(range(100_000 - DAYS_KEPT, 100_000))
    assert tank.readings[-1][0] == 1e5 * 86400 and len(tank.readings) <= MIN_READINGS
    assert len(tank.steps) == 50 and len(tank.refills) == len(tank.drops) == 10
    assert tank.refills[-1].at == 99_999
    dense = [[1e6 + i, 500.0] for i in range(50_000)]
    assert len(Tank.restore({**saved, "readings": dense}).readings) <= READINGS_MAX
