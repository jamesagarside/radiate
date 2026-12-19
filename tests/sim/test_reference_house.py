"""Closed-loop tests on the simulated reference house (spec 11)."""

import dataclasses

import pytest

from radiate.sim.reference import house_config
from radiate.sim.runner import Disturbances, run

SEEDS = (1, 2, 3)


@pytest.fixture(scope="module")
def runs():
    return {seed: (run("baseline", 5, 2, seed), run("radiate", 5, 2, seed)) for seed in SEEDS}


def test_guards_never_violated(runs):
    for _, radiate in runs.values():
        assert radiate.min_burn_violations == 0
        assert radiate.min_off_violations == 0
        assert radiate.max_starts_in_hour <= 3


def test_burner_does_not_fire_into_shut_valves(runs):
    # Relay time with no TRV open, only the stairs bypass taking the heat. It was 2.6 to
    # 6.1 % per seed while the toilet's setpoint was sent in the wrong frame and dump
    # rooms sat inside their TRV's hysteresis; now it is 0 to 0.3 %.
    for _, radiate in runs.values():
        assert radiate.relay_on_s > 0
        assert radiate.no_open_valve_s <= 0.01 * radiate.relay_on_s


def test_baseline_short_cycles_without_guards(runs):
    # The comparison is only meaningful if the baseline really does short-cycle.
    assert sum(b.min_burn_violations for b, _ in runs.values()) > 0


def test_fewer_longer_burns(runs):
    for baseline, radiate in runs.values():
        assert radiate.relay_starts < baseline.relay_starts / 2
        assert sum(radiate.relay_burns_s) / len(radiate.relay_burns_s) >= 3 * (
            sum(baseline.relay_burns_s) / len(baseline.relay_burns_s)
        )


def test_comfort_better_than_smart_trvs(runs):
    for baseline, radiate in runs.values():
        assert radiate.comfort_deficit_kh < 0.5 * baseline.comfort_deficit_kh
        assert radiate.overheat_kh <= baseline.overheat_kh + 1.0


def test_fire_does_not_corrupt_lounge_learning():
    no_fire = run("radiate", 5, 0, 1, disturbances=Disturbances(fire_days=frozenset()))
    fire = run("radiate", 5, 0, 1, disturbances=Disturbances(fire_days=frozenset({0, 1, 2, 3, 4})))
    a0, b0 = no_fire.engine.rooms["lounge"].est.a, no_fire.engine.rooms["lounge"].est.b
    a1, b1 = fire.engine.rooms["lounge"].est.a, fire.engine.rooms["lounge"].est.b
    assert abs(a1 - a0) / a0 < 0.35
    assert abs(b1 - b0) < 0.03
    assert fire.fire_flagged_minutes > 0


def test_no_fire_means_few_false_fire_flags():
    r = run("radiate", 5, 2, 1, disturbances=Disturbances(fire_days=frozenset()))
    assert r.fire_flagged_minutes < 120  # under 2 h over 3 measured days


def test_balancing_cuts_arrival_spread_when_everyone_calls_at_once():
    cfg = house_config()
    off = dataclasses.replace(cfg, balancing=False)
    spread_on = spread_off = 0.0
    for seed in SEEDS:
        kw = dict(seed=seed, outdoor_mean=-2.0, pump_qmax=0.15, optimum_start=False)
        spread_on += run("radiate", 5, 2, cfg=cfg, **kw).median_spread
        spread_off += run("radiate", 5, 2, cfg=off, **kw).median_spread
    assert spread_on < 0.9 * spread_off


def test_daily_accounting_matches_the_relay(runs):
    for _, radiate in runs.values():
        days = radiate.day_summaries
        assert [d["day"] for d in days] == [0, 1, 2, 3]
        for d in days:
            assert 0 < d["burner_hours"] < 24
            # Metered: burner time, inside relay time (the boiler's thermostat cycles).
            assert d["basis"] == "firing" and d["burner_hours"] <= d["relay_hours"]
            assert d["max_starts_in_hour"] <= 3
            assert d["burns"]["count"] in (d["starts"] - 1, d["starts"], d["starts"] + 1)
            assert d["balance"]["score"] is None or 0 <= d["balance"]["score"] <= 100
        # Measured days 2 to 4 (day 4 is still open): relay hours agree with the
        # simulator's own count, which only differs by burns crossing the edges.
        today = radiate.engine.ledger.summary(None)
        assert today["day"] == 4
        measured = sum(d["relay_hours"] for d in days[2:]) + today["relay_hours"]
        relay_h = sum(radiate.relay_burns_s) / 3600
        assert abs(measured - relay_h) < 0.1 * relay_h + 1.0
        # Heating and store burner time together match the simulated burner's.
        burner = sum(
            d["burner"]["heating_hours"] + d["burner"]["store_hours"] for d in [*days[2:], today]
        )
        assert abs(burner - radiate.burner_hours) < 0.1 * radiate.burner_hours + 1.0


def test_no_false_failure_alerts(runs):
    for _, radiate in runs.values():
        assert radiate.alert_minutes == {}, radiate.alert_minutes


def test_no_false_relearning(runs):
    # Change detection (spec 4.3) stays quiet when nothing about the house changed.
    for _, radiate in runs.values():
        assert {rid: rs.est.relearns for rid, rs in radiate.engine.rooms.items()} == dict.fromkeys(
            radiate.engine.rooms, 0
        )


def test_long_memory_relearns_a_radiator_that_lost_output():
    # Bedroom 1's radiator loses half its output on day 4 (silted up). With a two-year
    # memory alone the model would take weeks to follow; change detection re-learns it.
    # Learned gain before the change: about 3.0 K/h; with half the output from the
    # start: about 1.25 K/h.
    r = run("radiate", 6, 4, 1, radiator_output={"bedroom_1": (4 * 86400, 0.5)})
    est = r.engine.rooms["bedroom_1"].est
    assert est.relearns >= 1
    assert est.a < 1.5
    others = {rid: rs.est.relearns for rid, rs in r.engine.rooms.items() if rid != "bedroom_1"}
    assert set(others.values()) == {0}, others
    assert r.min_burn_violations == 0 and r.min_off_violations == 0


def test_out_of_oil_is_detected_and_the_boiler_keeps_calling():
    out_at = 2.5 * 86400  # tank runs dry at midday on day 2
    r = run("radiate", 4, 2, 1, oil_out_at_s=out_at)
    assert "boiler.no_heat" not in {k for k, t in r.first_alert_s.items() if t < out_at}
    detected = r.first_alert_s["boiler.no_heat"]
    assert detected - out_at < 3 * 3600
    assert r.last_actions.heating_relay  # still calling in case the boiler recovers
    # The lounge fire lit on day 3 is still seen, the radiators being cold; every other
    # room is held by the no-heat gate.
    gates = {rid: rs.learning_gate for rid, rs in r.engine.rooms.items()}
    assert gates.pop("lounge") in ("no_heat", "fire", "fire_holdoff")
    assert set(gates.values()) == {"no_heat"}


def test_seized_valve_is_flagged():
    r = run("radiate", 5, 2, 1, seized_valves=frozenset({"bedroom_2"}))
    assert r.engine.rooms["bedroom_2"].valve.untrusted
    assert [rid for rid, rs in r.engine.rooms.items() if rs.valve.untrusted] == ["bedroom_2"]
    assert "valve.stuck" in r.alert_minutes
    assert "boiler.no_heat" not in r.first_alert_s


@pytest.mark.parametrize("room", ["bedroom_1", "bedroom_2", "kitchen"])
def test_seized_valve_is_flagged_with_trvs_on_the_room_sensor(room):
    # Every TRV repeats its room sensor, so only the room can show its radiator is cold.
    # The flag stays: the house warming around the room, or the range cooker in the
    # kitchen, is not the radiator.
    r = run("radiate", 5, 2, 1, seized_valves=frozenset({room}), room_sensor_trvs=True)
    assert r.stuck_min == {room: 3 * 1440}
    assert r.first_alert_s["valve.stuck"] < 2 * 86400


@pytest.mark.parametrize("outdoor", [0.0, -3.0])
def test_seized_valve_is_flagged_within_a_day_in_cold_weather(outdoor):
    # A burn lasts most of a day in the cold. Judged once a burn, the lounge took 76 and
    # 91 hours to flag, with over 700 minutes of "No heat" meanwhile.
    r = run(
        "radiate",
        5,
        2,
        1,
        outdoor_mean=outdoor,
        seized_valves=frozenset({"lounge"}),
        room_sensor_trvs=True,
    )
    assert r.first_alert_s["valve.stuck"] < 86400
    assert r.stuck_min == {"lounge": 3 * 1440}
    assert r.alert_minutes.get("boiler.no_heat", 0) < 60


@pytest.mark.parametrize("outdoor", [4.0, 0.0, -3.0, -6.0])
def test_no_healthy_valve_is_flagged_with_trvs_on_the_room_sensor(outdoor):
    r = run("radiate", 5, 2, 1, outdoor_mean=outdoor, room_sensor_trvs=True)
    assert "valve.stuck" not in r.first_alert_s


@pytest.mark.parametrize("seed", SEEDS)
def test_leaking_valve_is_flagged(seed):
    # The dining valve lets a fifth of its full flow past when shut.
    r = run("radiate", 5, 2, seed, leaking_valves={"dining": 0.2})
    assert [rid for rid, rs in r.engine.rooms.items() if rs.valve.leaking] == ["dining"]
    # The check needs burns in which the dining valve stays shut while others heat, and
    # which burns those are depends on the whole closed loop: 0.9 to 2.9 days.
    assert r.first_alert_s["valve.leaking"] < 3 * 86400  # within the first three days
    assert r.engine.rooms["dining"].learning_gate == "valve_leaking"
    assert "valve.stuck" not in r.first_alert_s and "boiler.no_heat" not in r.first_alert_s
    assert r.min_burn_violations == 0 and r.min_off_violations == 0


def test_no_false_leak_flags_on_a_cold_day():
    # Seeds 1 to 3 in the mild scenario are covered by test_no_false_failure_alerts.
    for seed in SEEDS:
        r = run("radiate", 5, 2, seed, outdoor_mean=-2.0, pump_qmax=0.15, optimum_start=False)
        assert "valve.leaking" not in r.first_alert_s, seed
        assert not any(rs.valve.leak_burns for rs in r.engine.rooms.values()), seed


def test_crash_falls_back_safely(runs):
    # Radiate dies at midday on day 2 (setback). TRVs follow their mirrored on-device
    # schedules and the Shelly watchdog runs the boiler: no worse than smart TRVs.
    baseline, _ = runs[1]
    r = run("radiate", 5, 2, 1, crash_at_s=2.5 * 86400)
    assert r.comfort_deficit_kh <= 1.1 * baseline.comfort_deficit_kh
    assert r.min_burn_violations == 0


def test_crash_in_quiet_hours_leaves_the_valves_low():
    # The known cost of ADR-0010. Radiate dies at 02:00 with every valve held in `heat` at
    # the damp floor, below its 16 °C night setpoint. The valves stay there for good, so
    # the rooms fall well below what a midday crash leaves, but not to frost.
    cfg = dataclasses.replace(house_config(), quiet_hours=(22 * 60 + 30, 6 * 60))
    held = run("radiate", 5, 2, 1, cfg=cfg, crash_at_s=2 * 86400 + 2 * 3600)
    on_schedule = run("radiate", 5, 2, 1, cfg=cfg, crash_at_s=2.5 * 86400)
    assert held.comfort_deficit_kh > 2 * on_schedule.comfort_deficit_kh
    assert min(held.room_min_c.values()) > cfg.boiler.frost_c
    assert held.min_burn_violations == 0
