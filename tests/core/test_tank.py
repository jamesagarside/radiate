"""The oil tank model (radiate.core.tank): level, refills, burn rate and days left."""

from __future__ import annotations

from radiate.core.tank import (
    FIT_MIN_DAYS,
    STALE_S,
    WINDOW_S,
    Tank,
    recent_firing_hours,
)

H = 3600.0
DAY = 86400.0
T0 = 1_796_000_000.0  # a wall-clock time; only differences matter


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


# --- readings and the level ---------------------------------------------------------


def test_the_level_is_the_median_and_wild_readings_do_not_move_it():
    # The reference sender on its first evening: 2034 and 2212 among readings near 1034.
    tank = Tank()
    feed(tank, [868, 863, 856, 2034, 2212, 1034, 1056, 1034, 1034], T0)
    assert tank.level() == 1034
    view = tank.view(T0 + 5 * H, [], 0.6, iso)
    assert view["level_litres"] == 1034
    assert view["noisy_readings"] == 5  # 856 to 868 as well as 2034 and 2212
    assert view["refills"] == []


def test_too_few_readings_give_no_level():
    tank = Tank()
    feed(tank, [1034, 1036], T0)
    assert tank.level() is None
    assert tank.view(T0 + H, [], 0.6, iso)["level_litres"] is None


def test_repeats_old_and_implausible_readings_are_ignored():
    tank = Tank()
    assert tank.report(1034, T0, T0, None)
    assert not tank.report(1034, T0, T0 + 900, None)  # heartbeat: same measured_at
    assert not tank.report(1030, T0 - 60, T0 + 900, None)  # older than the last
    assert not tank.report(-5, T0 + 60, T0 + 900, None)
    assert not tank.report(float("nan"), T0 + 60, T0 + 900, None)
    fresh = Tank()
    assert not fresh.report(1034, T0 - WINDOW_S - 1, T0, None)  # no backfill
    assert len(tank.readings) == 1


def test_a_reading_from_the_future_counts_as_now():
    tank = Tank()
    tank.report(1000, T0 + 3600, T0, None)
    assert tank.readings[-1][0] == T0


def test_readings_older_than_the_window_drop_out_and_the_level_goes_stale():
    tank = Tank()
    feed(tank, [1000, 1000, 1000], T0)
    tank.report(900, T0 + WINDOW_S + 2 * H, T0 + WINDOW_S + 2 * H, None)
    assert [v for _, v in tank.readings] == [900]
    later = T0 + WINDOW_S + 2 * H + STALE_S + 1
    assert tank.view(later, [], None, iso)["stale"] is True


def test_measured_since_is_the_first_reading_and_survives_forget():
    tank = Tank()
    feed(tank, [1000, 1000, 1000], T0)
    tank.forget()
    view = tank.view(T0 + H, [], None, iso)
    assert view["measured_since"] == iso(T0)
    assert view["level_litres"] is None
    assert view["source"] is None


# --- refills -----------------------------------------------------------------------


def test_three_agreeing_high_readings_are_a_refill():
    tank = Tank()
    t = feed(tank, [600, 602, 598, 600], T0)
    feed(tank, [1800, 1810, 1795], t)
    assert len(tank.refills) == 1
    r = tank.refills[0]
    assert (r.before, r.after) == (600, 1800)
    assert tank.level() == 1800  # the window restarted at the new level
    last = tank.view(t + 2 * H, [], None, iso)["last_refill"]
    assert last["added_litres"] == 1200


def test_high_readings_that_disagree_are_not_a_refill():
    tank = Tank()
    t = feed(tank, [1034, 1034, 1056, 1034], T0)
    feed(tank, [2034, 2212, 1500], t)
    assert tank.refills == []
    assert tank.level() == 1056


# --- burn rate ---------------------------------------------------------------------


def run_days(tank: Tank, days: int, lph: float, hours_per_day: float, start_level: float) -> None:
    """`days` whole metered days burning `lph`, with readings every half hour."""
    level = start_level
    t = T0
    for d in range(days + 1):
        if d > 0:
            level -= lph * hours_per_day
        # Noise of up to +-20 L around the true level, and one wild reading a day.
        values = [level + ((i * 7) % 41 - 20) for i in range(47)] + [level + 1100]
        for v in values:
            tank.report(v, t, t, "sensor.oil_tank_litres")
            t += 0.5 * H
        tank.close_day(summary(1000 + d, hours_per_day * 0.8, hours_per_day * 0.2), t)


def test_the_burn_rate_waits_for_three_weeks():
    tank = Tank()
    run_days(tank, FIT_MIN_DAYS - 1, 0.7, 4.0, 1500)
    fit = tank.fit()
    assert fit.status == "learning"
    assert fit.days == FIT_MIN_DAYS - 1


def test_the_burn_rate_is_learned_from_level_and_firing_hours():
    tank = Tank()
    run_days(tank, 28, 0.7, 8.0, 1500)
    fit = tank.fit()
    assert fit.status == "learned"
    assert abs(fit.lph - 0.7) < 0.03
    view = tank.view(T0 + 30 * DAY, [], 0.6, iso)
    assert view["burn_rate"]["ratio"] == round(fit.lph / 0.6, 3)


def test_too_small_a_drop_is_still_learning():
    tank = Tank()
    run_days(tank, 28, 0.7, 0.5, 1500)  # 0.35 L a day: under 10 L in four weeks
    assert tank.fit().status == "learning"


def test_an_implausible_rate_is_not_reported_as_learned():
    tank = Tank()
    run_days(tank, 28, 8.0, 1.0, 1500)
    fit = tank.fit()
    assert fit.status == "implausible"


def test_a_refill_or_partial_day_starts_a_new_run():
    tank = Tank()
    run_days(tank, 28, 0.7, 4.0, 1500)
    tank.days[-3].refill = True
    fit = tank.fit()
    assert fit.days == 2
    assert fit.status == "learning"
    tank = Tank()
    run_days(tank, 28, 0.7, 4.0, 1500)
    tank.close_day(summary(2000, 4.0, partial=True), T0 + 40 * DAY)
    assert tank.days[-1].whole is False
    assert tank.fit().days == 0


def test_a_relay_basis_day_is_not_whole():
    tank = Tank()
    tank.close_day(summary(1, 3.0, basis="relay", burner={"metered": False}), T0)
    assert tank.days[0].whole is False
    assert tank.days[0].firing_h is None


# --- days left ---------------------------------------------------------------------


def test_days_left_from_the_nozzle_rating_and_the_ledgers_last_week():
    tank = Tank()
    feed(tank, [1000, 1000, 1000], T0)
    history = [summary(d, 3.0, 1.0) for d in range(7)]
    view = tank.view(T0 + 2 * H, history, 0.5, iso)
    assert view["use_litres_per_day"] == 2.0
    assert view["use_rate"] == "nozzle"
    assert view["use_days"] == 7
    assert view["days_left"] == 500.0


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


# --- persistence -------------------------------------------------------------------


def test_dump_and_restore():
    tank = Tank()
    t = feed(tank, [600, 602, 598, 600], T0)
    feed(tank, [1800, 1810, 1795], t)
    tank.close_day(summary(5, 2.0), t + H)
    again = Tank.restore(tank.dump())
    assert again == tank


def test_restore_of_unusable_data_is_an_empty_tank():
    assert Tank.restore(None) == Tank()
    assert Tank.restore({"readings": [["x"]]}) == Tank()
