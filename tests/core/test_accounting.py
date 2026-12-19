"""Oil and runtime accounting, and the daily balance score (spec 5.6, 9)."""

import pytest

from radiate.core import EngineState, HouseConfig, RoomConfig, RoomInput, Snapshot, decide
from radiate.core.accounting import Ledger, balance_score

MIN = 60.0


def feed(ledger, minutes, day=0, start=0, relay=lambda m: False, calling=lambda m: set(), **kw):
    closed = []
    for m in range(start, start + minutes):
        out = ledger.update(
            m * MIN,
            day,
            relay_on=relay(m),
            firing=relay(m),
            calling=calling(m),
            below={},
            **kw,
        )
        if out is not None:
            closed.append(out)
    return closed


def test_burner_hours_starts_and_burn_lengths():
    ledger = Ledger()
    # Burns of 30 and 90 minutes.
    on = lambda m: 10 <= m < 40 or 100 <= m < 190  # noqa: E731
    feed(ledger, 240, relay=on)
    s = ledger.summary(nozzle_lph=None)
    assert s["starts"] == 2
    assert s["burner_hours"] == pytest.approx(2.0)
    assert s["burns"]["count"] == 2
    assert s["burns"]["mean_min"] == pytest.approx(60.0)
    assert s["burns"]["max_min"] == pytest.approx(90.0)
    assert s["burns"]["histogram"] == {
        "under_10": 0,
        "10_to_20": 0,
        "20_to_30": 0,
        "30_to_60": 1,
        "60_to_120": 1,
        "over_120": 0,
    }
    assert s["max_starts_in_hour"] == 1
    assert s["litres"] is None and s["kwh"] is None
    assert s["basis"] == "relay"


def test_litres_and_kwh_with_a_nozzle_rating():
    ledger = Ledger()
    feed(ledger, 121, relay=lambda m: m < 120)  # on for exactly 2 hours
    s = ledger.summary(nozzle_lph=2.0)
    assert s["burner_hours"] == pytest.approx(2.0)
    assert s["litres"] == pytest.approx(4.0)
    assert s["kwh"] == pytest.approx(4.0 * 10.35 * 0.85, abs=0.1)


def test_day_rolls_over_and_returns_the_closed_day():
    ledger = Ledger()
    feed(ledger, 60, day=5, relay=lambda m: 10 <= m < 30)
    closed = feed(ledger, 10, day=6, start=60)
    assert len(closed) == 1
    assert closed[0]["day"] == 5 and closed[0]["starts"] == 1
    assert ledger.summary(None)["day"] == 6 and ledger.summary(None)["starts"] == 0
    assert ledger.history[-1]["day"] == 5


def test_a_burn_across_midnight_counts_hours_on_each_day():
    ledger = Ledger()
    feed(ledger, 60, day=0, relay=lambda m: m >= 30)
    closed = feed(ledger, 60, day=1, start=60, relay=lambda m: m < 90)
    assert closed[0]["burner_hours"] == pytest.approx(0.5, abs=0.02)
    s = ledger.summary(None)
    assert s["burner_hours"] == pytest.approx(0.5, abs=0.02)
    assert s["burns"]["count"] == 1  # the burn ended on day 1


def test_long_gaps_are_not_counted_as_burning():
    ledger = Ledger()
    ledger.update(0.0, 0, relay_on=True, firing=True, calling=set(), below={})
    ledger.update(3 * 3600.0, 0, relay_on=True, firing=True, calling=set(), below={})
    assert ledger.summary(None)["burner_hours"] < 0.1


def test_comfort_minutes_below():
    ledger = Ledger()
    for m in range(30):
        ledger.update(
            m * MIN, 0, relay_on=False, firing=False, calling=set(), below={"bed": m < 20}
        )
    assert ledger.summary(None)["comfort_minutes_below"] == {"bed": pytest.approx(19.0)}


def test_arrival_spread_and_balance_score():
    ledger = Ledger()
    # Two rooms call at burn start; bed arrives after 20 min, dining after 50.
    calling = lambda m: {r for r, t in (("bed", 20), ("dining", 50)) if m < t}  # noqa: E731
    feed(ledger, 80, relay=lambda m: m < 60, calling=calling)
    s = ledger.summary(None)
    assert s["balance"]["starts_measured"] == 1
    assert s["balance"]["arrival_spread_min"] == pytest.approx(30.0)
    assert s["balance"]["score"] == pytest.approx(75.0)


def test_single_room_burns_are_not_scored():
    ledger = Ledger()
    feed(ledger, 60, relay=lambda m: m < 40, calling=lambda m: {"bed"} if m < 30 else set())
    b = ledger.summary(None)["balance"]
    assert b["starts_measured"] == 0 and b["score"] is None


def test_room_still_calling_when_the_burn_ends_arrives_then():
    ledger = Ledger()
    calling = lambda m: {"bed", "dining"} if m < 10 else {"dining"}  # noqa: E731
    feed(ledger, 60, relay=lambda m: m < 40, calling=calling)
    assert ledger.summary(None)["balance"]["arrival_spread_min"] == pytest.approx(30.0)


def test_burn_where_no_room_arrives_is_not_scored():
    ledger = Ledger()
    feed(ledger, 60, relay=lambda m: m < 40, calling=lambda m: {"bed", "dining"})
    assert ledger.summary(None)["balance"]["starts_measured"] == 0


def test_balance_score_formula():
    assert balance_score([]) is None
    assert balance_score([0.0]) == 100.0
    assert balance_score([60.0, 30.0, 90.0]) == 50.0
    assert balance_score([200.0]) == 0.0


def test_day_from_minute_of_day_when_no_label():
    ledger = Ledger()
    ledger.update(0.0, None, relay_on=False, firing=False, calling=set(), below={}, minute=1430)
    closed = ledger.update(
        60 * MIN, None, relay_on=False, firing=False, calling=set(), below={}, minute=10
    )
    assert closed is not None and ledger.summary(None)["day"] == closed["day"] + 1


def ticks(ledger, minutes, day, *, start, offset=0.0, relay=lambda m: False, calling=None):
    """One tick a minute from minute `start`, with the local minute of day."""
    out = None
    for m in range(start, start + minutes):
        closed = ledger.update(
            offset + m * MIN,
            day,
            relay_on=relay(m),
            firing=relay(m),
            calling=(calling or (lambda m: set()))(m),
            below={},
            minute=m % 1440,
        )
        out = closed or out
    return out


def burn_at_13(m):
    return 780 <= m < 840


def two_rooms_at_13(m):
    # Two rooms call at the start of the 13:00 burn; the second arrives 20 min later.
    return {r for r, t in (("bed", 800), ("dining", 820)) if 780 <= m < t}


def test_a_whole_day_is_scored():
    ledger = Ledger()
    ticks(ledger, 1440, 0, start=0, relay=burn_at_13, calling=two_rooms_at_13)
    closed = ticks(ledger, 1, 1, start=1440)
    assert closed["partial"] is False
    assert closed["balance"]["score"] == pytest.approx(100 * (1 - 20 / 120), abs=0.1)
    assert ledger.summary(None)["partial"] is False  # day 1 started at midnight


def test_a_day_started_after_midnight_is_partial_and_not_scored():
    # Radiate's first day began at 12:00 with untrained models: a balance score would
    # describe the cold start, not the house.
    ledger = Ledger()
    ticks(ledger, 720, 0, start=720, relay=burn_at_13, calling=two_rooms_at_13)
    closed = ticks(ledger, 1, 1, start=1440)
    assert closed["partial"] is True
    assert closed["balance"]["starts_measured"] == 1
    assert closed["balance"]["score"] is None
    assert closed["burner_hours"] == pytest.approx(1.0)  # what was seen still counts


def test_a_start_a_few_minutes_after_midnight_still_counts_as_whole():
    ledger = Ledger()
    ticks(ledger, 1430, 0, start=10)
    assert ticks(ledger, 1, 1, start=1440)["partial"] is False


def test_a_long_gap_makes_the_day_partial():
    ledger = Ledger()
    ticks(ledger, 600, 0, start=0)  # 00:00 to 10:00
    ticks(ledger, 720, 0, start=720, offset=0.0)  # nothing seen from 10:00 to 12:00
    assert ledger.summary(None)["partial"] is True


def test_a_short_gap_does_not():
    ledger = Ledger()
    ticks(ledger, 600, 0, start=0)
    ticks(ledger, 830, 0, start=610)  # 10 min unseen
    assert ledger.summary(None)["partial"] is False


def test_a_gap_across_midnight_marks_both_days():
    ledger = Ledger()
    ticks(ledger, 1380, 0, start=0)  # to 23:00
    closed = ticks(ledger, 60, 1, start=1440 + 120)  # nothing seen until 02:00
    assert closed["day"] == 0 and closed["partial"] is True
    assert ledger.summary(None)["partial"] is True


def test_minute_unknown_assumes_the_whole_day_was_seen():
    ledger = Ledger()
    feed(ledger, 60, day=0, start=720)
    assert ledger.summary(None)["partial"] is False


# --- burner metering and dry run (spec 5.6) ---------------------------------------------


def test_metered_burner_time_replaces_relay_time():
    # Relay on for 100 min; the burner fires 46 min, rests 4 on the boiler's own
    # thermostat, then fires 3 short burns of 5 min.
    ledger = Ledger()
    relay = lambda m: 10 <= m < 110  # noqa: E731
    fires = [(12, 58), (62, 67), (75, 80), (90, 95)]
    burner = lambda m: any(a <= m < b for a, b in fires)  # noqa: E731
    for m in range(130):
        ledger.update(
            m * MIN,
            0,
            relay_on=relay(m),
            firing=relay(m),
            calling=set(),
            below={},
            heating_burner=burner(m),
        )
    s = ledger.summary(nozzle_lph=1.64)
    assert s["basis"] == "firing"
    assert s["burner_hours"] == pytest.approx(61 / 60, abs=0.01)
    assert s["relay_hours"] == pytest.approx(100 / 60, abs=0.01)
    assert s["litres"] == pytest.approx(61 / 60 * 1.64, abs=0.01)
    assert s["litres_relay"] == pytest.approx(100 / 60 * 1.64, abs=0.01)
    assert s["starts"] == 1  # relay starts, as the boiler guard counts them
    assert s["burner"]["metered"] is True
    assert s["burner"]["heating_starts"] == 4
    assert s["burner"]["heating_hours"] == pytest.approx(61 / 60, abs=0.01)


def test_store_burner_time_is_kept_apart():
    ledger = Ledger()
    for m in range(60):
        ledger.update(
            m * MIN,
            0,
            relay_on=False,
            firing=False,
            calling=set(),
            below={},
            heating_burner=False,
            store_burner=5 <= m < 14,
        )
    s = ledger.summary(nozzle_lph=1.64)
    assert s["burner_hours"] == 0.0
    assert s["burner"]["store_hours"] == pytest.approx(9 / 60, abs=0.01)
    assert s["burner"]["store_starts"] == 1
    assert s["burner"]["store_litres"] == pytest.approx(9 / 60 * 1.64, abs=0.01)
    assert s["litres"] == 0.0 and s["kwh"] == 0.0


def test_totals_add_the_store_to_the_heating():
    ledger = Ledger()
    for m in range(121):
        ledger.update(
            m * MIN,
            0,
            relay_on=m < 60,
            firing=m < 60,
            calling=set(),
            below={},
            heating_burner=m < 60,
            store_burner=60 <= m < 90,
        )
    s = ledger.summary(nozzle_lph=2.0)
    assert (s["burner_hours"], s["litres"]) == (1.0, 2.0)
    assert (s["burner_hours_total"], s["litres_total"]) == (1.5, 3.0)
    assert s["kwh_total"] == pytest.approx(1.5 * s["kwh"], abs=0.1)
    without = ledger.summary(nozzle_lph=None)
    assert without["burner_hours_total"] == 1.5
    assert without["litres_total"] is None and without["kwh_total"] is None


def test_heating_and_store_firing_together_is_one_burner():
    ledger = Ledger()
    for m in range(121):
        ledger.update(
            m * MIN,
            0,
            relay_on=m < 60,
            firing=m < 60,
            calling=set(),
            below={},
            heating_burner=m < 60,
            store_burner=40 <= m < 90,
        )
    s = ledger.summary(nozzle_lph=2.0)
    assert s["burner_hours"] == 1.0 and s["burner"]["store_hours"] == pytest.approx(
        50 / 60, abs=0.01
    )
    assert s["burner_hours_total"] == 1.5 and s["litres_total"] == 3.0


def test_totals_without_metering_are_the_heating_alone():
    ledger = Ledger()
    feed(ledger, 121, relay=lambda m: m < 120)
    s = ledger.summary(nozzle_lph=2.0)
    assert s["litres_total"] == s["litres"] and s["burner_hours_total"] == s["burner_hours"]


def test_unmetered_relay_time_is_the_fallback_basis():
    ledger = Ledger()
    feed(ledger, 121, relay=lambda m: m < 120)
    s = ledger.summary(nozzle_lph=2.0)
    assert s["basis"] == "relay"
    assert s["burner_hours"] == pytest.approx(2.0) == s["relay_hours"]
    assert s["litres"] == pytest.approx(4.0) == s["litres_relay"]
    assert s["burner"]["metered"] is False and s["burner"]["heating_hours"] is None


def test_part_metered_day_is_mixed():
    ledger = Ledger()
    for m in range(120):
        ledger.update(
            m * MIN,
            0,
            relay_on=True,
            firing=True,
            calling=set(),
            below={},
            heating_burner=(m % 2 == 0) if m >= 60 else None,
        )
    s = ledger.summary(nozzle_lph=None)
    assert s["basis"] == "mixed"
    assert s["burner_hours"] == pytest.approx((60 + 30) / 60, abs=0.02)


def test_dry_run_relay_time_is_not_burner_time():
    # A dry run: Radiate does not run the boiler, so without metering its relay time
    # says nothing about the burner (the 538 min burn before go-live).
    ledger = Ledger()
    two = lambda m: {"a", "b"} if m < 30 else ({"b"} if m < 60 else set())  # noqa: E731
    feed(ledger, 600, relay=lambda m: m < 538, calling=two, live=False)
    s = ledger.summary(nozzle_lph=1.64)
    assert s["burner_hours"] == 0.0 and s["litres"] == 0.0
    assert s["relay_hours"] == pytest.approx(538 / 60, abs=0.01)
    assert s["balance"]["starts_measured"] == 0


def test_dry_run_metered_burner_time_still_counts():
    ledger = Ledger()
    feed(ledger, 60, relay=lambda m: m < 50, live=False, heating_burner=True)
    assert ledger.summary(None)["burner_hours"] == pytest.approx(59 / 60, abs=0.01)


def test_relay_not_read_counts_nothing():
    # The driver stood in its last command: no relay time, no starts.
    ledger = Ledger()
    feed(ledger, 120, relay=lambda m: m % 30 < 20, relay_observed=False)
    s = ledger.summary(None)
    assert s["burner_hours"] == 0.0 and s["relay_hours"] == 0.0 and s["starts"] == 0


# --- unread time, restarts and burner starts (spec 5.6) ----------------------------------


def metered(ledger, minutes, *, start=0, day=0, fires=lambda m: False, unread=lambda m: False):
    """A metered day: the relay on with the burner, except while the relay is unread."""
    closed = None
    for m in range(start, start + minutes):
        seen = not unread(m)
        closed = (
            ledger.update(
                m * MIN,
                day,
                relay_on=fires(m),
                firing=fires(m),
                calling=set(),
                below={},
                minute=m % 1440,
                relay_observed=seen,
                relay_unread=not seen,
                heating_burner=fires(m) if seen else None,
                store_burner=False if seen else None,
            )
            or closed
        )
    return closed


def test_a_twelve_hour_relay_outage_makes_the_day_partial():
    ledger = Ledger()
    # 6 hours of firing, spread evenly; the relay can't be read from 06:00 to 18:00.
    metered(ledger, 1440, fires=lambda m: m % 60 < 15, unread=lambda m: 360 <= m < 1080)
    s = ledger.summary(nozzle_lph=1.5)
    assert s["burner_hours"] == pytest.approx(3.0, abs=0.05)  # only what was seen
    assert s["relay_unread_s"] == pytest.approx(12 * 3600, abs=60)
    assert s["unseen_s"] == 0
    assert s["partial"] is True and s["balance"]["score"] is None
    assert ledger.today.unread_alert


def test_a_short_relay_outage_is_reported_but_the_day_is_whole():
    ledger = Ledger()
    metered(ledger, 1440, unread=lambda m: 600 <= m < 608)
    s = ledger.summary(None)
    assert s["relay_unread_s"] == 480 and s["partial"] is False
    assert not ledger.today.unread_alert
    metered(ledger, 10, start=1440, day=1)
    assert ledger.summary(None)["relay_unread_s"] == 0  # a new day starts at zero


def test_a_house_without_a_relay_has_no_unread_time():
    ledger = Ledger()
    feed(ledger, 120, relay_observed=False)
    s = ledger.summary(None)
    assert s["relay_unread_s"] == 0 and s["partial"] is False


@pytest.mark.parametrize(("minutes", "basis"), [(9, "firing"), (10, "mixed")])
def test_a_few_unmetered_minutes_leave_the_day_metered(minutes, basis):
    ledger = Ledger()
    for m in range(121):
        ledger.update(
            m * MIN,
            0,
            relay_on=True,
            firing=True,
            calling=set(),
            below={},
            heating_burner=None if m < minutes else False,
        )
    s = ledger.summary(None)
    assert s["basis"] == basis and s["fallback_s"] == minutes * 60


def test_burner_starts_count_one_burner_for_both_circuits():
    ledger = Ledger()
    # (heating, store): heating lights, the store joins it, both stop, the store lights.
    for i, (h, s) in enumerate([(0, 0), (1, 0), (1, 1), (0, 1), (0, 0), (0, 1), (0, 0)]):
        ledger.update(
            i * MIN,
            0,
            relay_on=True,
            firing=True,
            calling=set(),
            below={},
            heating_burner=bool(h),
            store_burner=bool(s),
        )
    b = ledger.summary(None)["burner"]
    assert (b["heating_starts"], b["store_starts"], b["starts"]) == (1, 2, 2)
    assert b["max_starts_in_hour"] == 2
    assert b["relights_per_relay_hour"] is None  # 6 minutes of relay time says little


def test_relights_inside_calls_and_burner_starts_in_the_last_hour():
    ledger = Ledger()
    # One relay call of two hours with the burner lighting every 15 minutes.
    for m in range(121):
        ledger.update(
            m * MIN,
            0 if m < 90 else 1,  # midnight does not reset the last hour
            relay_on=True,
            firing=True,
            calling=set(),
            below={},
            minute=(1350 + m) % 1440,
            heating_burner=5 <= m % 15 < 10,
        )
    yesterday = ledger.history[-1]["burner"]
    assert yesterday["heating_starts"] == 6 and yesterday["relights_per_relay_hour"] == 4.0
    assert ledger.summary(None)["burner"]["starts"] == 2
    assert ledger.burner_starts_last_hour(120 * MIN) == 4
    assert ledger.summary(None)["starts"] == 0  # relay starts stay relay starts


def test_burner_starts_are_unknown_without_metering():
    ledger = Ledger()
    feed(ledger, 60, relay=lambda m: m > 10)
    b = ledger.summary(None)["burner"]
    assert b["starts"] is None and b["max_starts_in_hour"] is None
    assert (
        b["relights"] is b["relights_per_relay_hour"] is None
        and ledger.burner_starts_last_hour(3600) is None
    )


def test_a_call_that_fires_throughout_has_no_relights():
    ledger = Ledger()
    # 12-minute calls every half hour, with the burner on for the whole of each.
    metered(ledger, 1440, fires=lambda m: 360 <= m < 1200 and m % 30 < 12)
    s = ledger.summary(None)
    assert s["starts"] == s["burner"]["heating_starts"] == 28
    assert s["burner"]["relights"] == 0 and s["burner"]["relights_per_relay_hour"] == 0.0


def calls(ledger, pattern, start=0, day=0):
    """One relay call per item, 30 minutes each and 10 apart. Each item is the minutes into
    the call that the burner is lit, such as `range(2, 10)`. Returns the next minute."""
    m = start
    for lit in pattern:
        for i in range(40):
            ledger.update(
                m * MIN,
                day,
                relay_on=i < 30,
                firing=i < 30,
                calling=set(),
                below={},
                heating_burner=i in lit,
            )
            m += 1
    return m


TWO_RELIGHTS = {*range(2, 8), *range(12, 16), *range(20, 26)}


def relights(ledger) -> int:
    return ledger.summary(None)["burner"]["relights"]


def test_calls_the_burner_never_lit_in_cancel_no_relights():
    ledger = Ledger()
    calls(ledger, [()] + [TWO_RELIGHTS] * 5 + [()] * 10)
    s = ledger.summary(None)
    assert s["burner"]["heating_starts"] == 15 and s["starts"] == 15
    assert s["burner"]["relights"] == 10
    assert s["burner"]["relights_per_relay_hour"] == 1.2  # in 8 relay hours


def test_the_first_lighting_after_a_relay_start_is_the_calls_own():
    ledger = Ledger()
    # Lit in the same reading as the relay, and late in the call: once each, no relight.
    calls(ledger, [(), range(0, 30), range(25, 30)])
    assert relights(ledger) == 0


def test_a_relight_after_midnight_belongs_to_the_new_day():
    ledger = Ledger()
    for m in range(60):
        ledger.update(
            m * MIN,
            0 if m < 30 else 1,
            relay_on=m > 0,
            firing=True,
            calling=set(),
            below={},
            heating_burner=m % 20 in range(5, 10),
        )
    assert ledger.history[-1]["burner"]["relights"] == 1  # lit at 5 and 25
    assert relights(ledger) == 1  # at 45: the call's first lighting was yesterday


def test_relights_before_a_restart_are_kept_at_least_in_part():
    """The saved state holds starts, not relights. The day's burner starts less its relay
    starts tends to be too few, so the count goes on from there."""
    ledger = Ledger()
    end = calls(ledger, [(), TWO_RELIGHTS, TWO_RELIGHTS])
    assert relights(ledger) == 4
    restored = Ledger(started=True, last_t=ledger.last_t, resumed=True)
    restored.today.burner_starts = ledger.today.burner_starts
    restored.today.starts = list(ledger.today.starts)
    calls(restored, [(), TWO_RELIGHTS], start=end + 5)
    assert relights(restored) == 4 + 2


def lost_power(relay_on, live=True, store=False):
    """Two hours with the power readings missing from minute 30 to 75."""
    ledger = Ledger()
    for m in range(121):
        lost = 30 <= m < 75
        ledger.update(
            m * MIN,
            0,
            relay_on=relay_on,
            firing=relay_on,
            calling=set(),
            below={},
            minute=m,
            live=live,
            heating_burner=None if lost and not store else False,
            store_burner=None if lost else False,
            relay_unread=lost,
        )
    return ledger


def test_a_lost_power_reading_is_counted_once():
    # The heating relay is on: its time stands in for the burner's, so none is missing.
    ledger = lost_power(relay_on=True)
    s = ledger.summary(None)
    assert (s["fallback_s"], s["relay_unread_s"]) == (2700, 0)
    assert s["basis"] == "mixed" and not s["partial"] and not ledger.today.unread_alert
    # In a dry run relay time is not burner time, so those minutes went uncounted.
    s = lost_power(relay_on=True, live=False).summary(None)
    assert (s["fallback_s"], s["relay_unread_s"], s["partial"]) == (0, 2700, True)
    # The store's reading alone: nothing stands in for it.
    s = lost_power(relay_on=False, store=True).summary(None)
    assert (s["fallback_s"], s["relay_unread_s"]) == (0, 2700)


def test_a_room_on_its_trv_fallback_is_left_out_of_comfort():
    # A dead sensor held at 15 °C used to log every minute of the day as too cold.
    cfg = HouseConfig(rooms=(RoomConfig("kitchen", "Kitchen"), RoomConfig("bed", "Bedroom")))

    def below(age_s: float) -> dict[str, float]:
        st = EngineState.new(cfg)
        for m in range(30):
            kitchen = RoomInput(
                temperature=15.0, temperature_age_s=age_s, trv_temperature=15.0, setpoint=18.0
            )
            bed = RoomInput(temperature=15.0, trv_temperature=15.0, setpoint=18.0)
            rooms = {"kitchen": kitchen, "bed": bed}
            decide(cfg, Snapshot(m * MIN, 12 * 60, 5.0, rooms, False, False), st)
        return st.ledger.summary(None)["comfort_minutes_below"]

    assert set(below(0.0)) == {"kitchen", "bed"}
    assert set(below(6 * 3600.0)) == {"bed"}


@pytest.mark.parametrize(("no_heat", "hours"), [(False, 2.0), (True, 0.0)])
def test_relay_time_is_not_burner_time_while_there_is_no_heat(no_heat, hours):
    """A lockout or an empty tank: after 24 hours of it the metering proof has lapsed. The
    oil for such a day is uncertain, so it is partial."""
    ledger = Ledger()
    for m in range(121):
        ledger.update(
            m * MIN, 0, relay_on=True, firing=True, calling=set(), below={}, no_heat=no_heat
        )
    s = ledger.summary(1.0)
    assert s["burner_hours"] == s["litres"] == hours and s["relay_hours"] == 2.0
    assert s["partial"] is no_heat
    assert s["relay_unread_s"] == 0  # it was read: no alert says otherwise


def test_a_metered_lockout_is_certain():
    """While metering still shows the burner off, nothing is in doubt."""
    ledger = Ledger()
    for m in range(121):
        ledger.update(
            m * MIN,
            0,
            relay_on=True,
            firing=True,
            calling=set(),
            below={},
            heating_burner=False,
            no_heat=True,
        )
    s = ledger.summary(1.0)
    assert s["basis"] == "firing" and s["burner_hours"] == 0.0 and s["partial"] is False


def test_the_day_after_a_lockout_is_whole_again():
    ledger = Ledger()
    for m in range(120):
        ledger.update(
            m * MIN,
            0 if m < 60 else 1,
            relay_on=m < 50,
            firing=m < 50,
            calling=set(),
            below={},
            no_heat=30 <= m < 50,
        )
    closed = ledger.history[-1]
    assert closed["partial"] is True and closed["burner_hours"] == 0.5
    assert ledger.summary(None)["partial"] is False
