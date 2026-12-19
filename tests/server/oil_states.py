"""The demo house's `state` and daily tank levels in every state the Oil view words
differently, each worked out by the server itself. `test_oil_js.py` feeds them to the UI's
words. To check the view in a browser, run

    python -m tests.server.oil_states --serve

which serves each state on a port of its own."""

from __future__ import annotations

import asyncio
import json
import sys
from collections.abc import Callable
from dataclasses import replace

from radiate.core.types import TankConfig
from radiate.server.bridge import handle, run_sync
from radiate.server.demo import demo_runtime

DAY = 86400


def _break(*_args, **_kw):
    raise ZeroDivisionError("broken on purpose")


def _start(start_hour: float = 18.0):
    rt = demo_runtime(start_hour=start_hour)
    _minutes(rt, 120)
    return rt


def _minutes(rt, n: int) -> None:
    for _ in range(n):
        run_sync(rt.step())


def _tank_config(rt, **changes) -> None:
    rt.cfg = replace(rt.cfg, tank=replace(rt.cfg.tank, **changes))


def _first_days(rt, days: int) -> None:
    """Only this many days of readings so far."""
    tank = rt.tank
    tank.days, tank.refills = tank.days[-days:] if days else [], []
    tank.first_at = rt.wall() - (days + 0.5) * DAY
    tank.last_use = tank.draw = tank.since = None
    rt.costs.days = rt.costs.days[-days:] if days else []
    rt.state.ledger.history = []


def _step(rt, litres: float) -> None:
    """The last day's level is out of line with the fall before it."""
    tank = rt.tank
    tank.days[-1].level += litres
    tank.level += litres
    rt.driver.tank.level += litres
    tank.readings = [(t, v + litres) for t, v in tank.readings]


def _silence(rt, days: float) -> None:
    rt.driver.tank = None
    base = rt.wall
    rt.wall = lambda: base() + days * DAY


def _leak(rt, litres_a_day: float) -> None:
    rt.driver.tank.level = rt.tank.level
    for i, d in enumerate(rt.tank.days[-6:]):
        d.level -= litres_a_day * (i + 0.5)
    lost = litres_a_day * 6
    rt.tank.level -= lost
    rt.tank.readings = [(t, v - lost) for t, v in rt.tank.readings]
    rt.driver.tank.level -= lost
    # Two day closes in a row raise the alert.
    for _ in range(2):
        for _ in range(24):
            rt.driver.tank.level -= litres_a_day / 24
            _minutes(rt, 60)


def measured(rt) -> None:
    pass


def first_days(rt) -> None:
    _first_days(rt, 1)


def provisional(rt) -> None:
    """Six days from a sensor that reads in steps of 20 L."""
    _first_days(rt, 6)
    _tank_config(rt, resolution_l=20.0)
    for day in rt.tank.days:
        day.level = 20.0 * round(day.level / 20.0)


def step_down(rt) -> None:
    _step(rt, -90.0)


def step_up(rt) -> None:
    _step(rt, 90.0)


def stale(rt) -> None:
    _silence(rt, 3)


def unexplained(rt) -> None:
    _leak(rt, 20.0)


def no_price(rt) -> None:
    _tank_config(rt, price_per_litre=None)


def _unmetered(day) -> None:
    day.heating = day.hot_water = day.used = None
    day.tank = 14.0


def mixed_month(rt) -> None:
    """The burner wasn't metered yesterday."""
    _unmetered(rt.costs.days[-1])


def no_metering(rt) -> None:
    for d in rt.tank.days:
        d.firing_h, d.whole = None, False
    for d in rt.costs.days:
        _unmetered(d)
    real = rt.driver.snapshot

    async def unmetered(*args):
        snap = await real(*args)
        snap.heating_burner = snap.store_burner = None
        return snap

    rt.driver.snapshot = unmetered
    ledger = rt.state.ledger
    ledger.today = type(ledger.today)(ledger.today.day)
    ledger.burner = ledger.store_burner = None
    ledger.history = []
    _minutes(rt, 60)


def appliance_off(rt) -> None:
    handle(rt, "POST", "appliances/range_cooker", {"on": False})


def mismatch(rt) -> None:
    """Nothing is named on the tank but the boiler."""
    rt.cfg = replace(rt.cfg, tank=TankConfig(capacity_l=2000, reserve_l=100, price_per_litre=0.98))
    rt.costs.days = [replace(d, on={}) for d in rt.costs.days]


def fault(rt) -> None:
    _minutes(rt, 1)
    rt._tank_view = _break


STATES: dict[str, Callable] = {
    f.__name__: f
    for f in (
        measured,
        first_days,
        provisional,
        step_down,
        step_up,
        stale,
        fault,
        unexplained,
        no_price,
        no_metering,
        mixed_month,
        appliance_off,
        mismatch,
    )
}


def runtime(name: str):
    """A demo house in one of `STATES`."""
    rt = _start()
    STATES[name](rt)
    _minutes(rt, 2)
    return rt


def build(name: str) -> dict:
    """`{"state": ..., "levels": ...}` for one of `STATES`."""
    return _bodies(runtime(name))


def _bodies(rt) -> dict:
    return {"state": rt.describe(), "levels": handle(rt, "GET", "oil-tank/levels")}


async def _serve(port: int) -> None:
    """Every state on a port of its own, held still, for checking the view in a browser.
    A change made there (the appliance switch) is stepped once, so it shows."""
    from aiohttp import web

    from radiate.server.app import create_app

    for i, name in enumerate(STATES):
        runner = web.AppRunner(create_app(await asyncio.to_thread(runtime, name)))
        await runner.setup()
        await web.TCPSite(runner, "127.0.0.1", port + i).start()
        print(f"http://127.0.0.1:{port + i}/#oil  {name}", flush=True)
    await asyncio.Event().wait()


if __name__ == "__main__":
    if sys.argv[1:2] == ["--serve"]:
        asyncio.run(_serve(int(sys.argv[2]) if len(sys.argv) > 2 else 8111))
    else:
        json.dump({name: build(name) for name in (sys.argv[1:] or STATES)}, sys.stdout)
