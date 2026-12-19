"""The demo house's oil tank: about two months of made-up levels, then a level that falls
with what the simulated boiler burns and the range cooker takes.

Nothing here reaches a heating decision. It only reports readings, as Home Assistant would
(`POST /api/v1/oil-tank`), so the Oil view has something to show.
"""

from __future__ import annotations

import math

from radiate.core.accounting import DayTotals, Ledger
from radiate.core.tank import Jump, TankDay
from radiate.core.types import Appliance, TankConfig

CAPACITY_L = 2000.0
PRICE_PER_LITRE = 0.98
COOKER = Appliance("range_cooker", "Range cooker", room="kitchen", rated_lpd=5.6)
COOKER_LPD = 5.6
TANK = TankConfig(
    capacity_l=CAPACITY_L,
    reserve_l=100.0,
    appliances=(COOKER,),
    price_per_litre=PRICE_PER_LITRE,
)
# The same settings in a house file, for the Settings view.
TANK_FILE: dict = {
    "capacity_l": 2000,
    "reserve_l": 100,
    "price_per_litre": PRICE_PER_LITRE,
    "currency": "GBP",
    "appliances": [
        {
            "name": COOKER.name,
            "kind": COOKER.kind,
            "room": "kitchen",
            "rated_l_per_week": 39.2,
        }
    ],
}

SOURCE = "sensor.oil_tank_litres"
START_L = 1240.0  # in the tank when the demo starts
PAST_DAYS = 70
DELIVERY_DAYS_AGO = 33
DELIVERY_L = 900.0
DELIVER_AT_L = 250.0  # a long demo gets another delivery rather than running dry
STEP_L = 2.0  # the sensor's smallest change
REPORT_S = 1800.0


def _firing_h(ago: int) -> tuple[float, float]:
    """Heating and hot-water firing hours on a day this many days ago: it got colder, and
    has been steady since the delivery."""
    cold = min(1.0, (PAST_DAYS - ago) / (PAST_DAYS - DELIVERY_DAYS_AGO))
    return round(2.6 + 2.6 * cold + 0.3 * math.sin(ago * 1.9), 2), 0.8


def _closed_day(day: int, heating_h: float, water_h: float, lph: float) -> dict:
    totals = DayTotals(
        day,
        burner_s=heating_h * 3600,
        firing_s=heating_h * 3600,
        metered_s=86400.0,
        store_firing_s=water_h * 3600,
    )
    return Ledger(today=totals).summary(lph)


def _seen(litres: float) -> float:
    return STEP_L * round(litres / STEP_L)


class DemoTank:
    """Keeps the level and reports it. `rt` is the demo's runtime, with `TANK` set."""

    def __init__(self, rt) -> None:
        self.rt = rt
        self.level = START_L
        self.burned_s = rt.driver.house.boiler.burner_on_s
        self.then = self.reported = rt.driver.clock()
        self._fill_in_the_past()

    def _fill_in_the_past(self) -> None:
        rt, lph, wall = self.rt, self.rt.cfg.boiler.nozzle_lph, self.rt.wall()
        today = rt._today()[0]
        level, days, summaries = START_L, [], []
        simulated = {s["day"]: s for s in rt.daily.days()}  # `serve --demo-days`
        for ago in range(1, PAST_DAYS + 1):
            summary = simulated.get(today - ago) or _closed_day(today - ago, *_firing_h(ago), lph)
            firing_h = summary["burner_hours_total"]
            used = COOKER_LPD + firing_h * lph
            middle = level + used / 2  # a day's level stands for its midday
            delivered = ago == DELIVERY_DAYS_AGO
            days.append(TankDay(today - ago, _seen(middle), firing_h, True, delivered))
            level += used
            if delivered:
                at = wall - ago * 86400
                before = _seen(level - DELIVERY_L)
                refill = Jump(at, before, before + DELIVERY_L, today - ago, moved=True)
                level -= DELIVERY_L
            summaries.append(summary)
        if not rt.state.ledger.history:  # the boiler's own use, for with the cooker off
            rt.state.ledger.history = summaries[6::-1]
        tank = rt.tank
        tank.days, tank.refills = days[::-1], [refill]
        tank.first_at = wall - PAST_DAYS * 86400
        for back in range(46, -1, -1):  # the last day's readings
            fell = back * REPORT_S / 86400 * COOKER_LPD
            rt.report_oil_tank(_seen(START_L + fell), wall - back * REPORT_S, SOURCE)
        tank.learn_draw(rt.cfg.tank)
        view = rt._tank_view(tank, [])
        rt.costs.fill(summaries[::-1], tank, view, rt.cfg.tank, today, wall, lph)

    def tick(self) -> None:
        """After each simulated minute: burn the oil, and report the level now and then."""
        rt, now = self.rt, self.rt.driver.clock()
        burned_s = rt.driver.house.boiler.burner_on_s
        self.level -= (burned_s - self.burned_s) / 3600 * (rt.cfg.boiler.nozzle_lph or 0.0)
        if rt.switches.on(COOKER.id):
            self.level -= (now - self.then) / 86400 * COOKER_LPD
        self.burned_s, self.then = burned_s, now
        if self.level < DELIVER_AT_L:
            self.level += DELIVERY_L
        if now - self.reported >= REPORT_S:
            self.reported = now
            rt.report_oil_tank(_seen(self.level), None, SOURCE)
