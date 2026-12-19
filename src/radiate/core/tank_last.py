"""The oil tank as it last worked out, for when it can't be.

A fault in the tank figures must not take a low-oil warning down with it. The runtime
keeps the view, the alerts and the tank from the last tick that worked, and saves them.
While the figures fail, the level stays as it was, marked stale, days left count down
from then, the alerts stay up, and `oil.fault` says why.

Pure: the caller passes wall-clock seconds. It does little on purpose, as it runs when
`radiate.core.tank` has failed.
"""

from __future__ import annotations

import math
from collections.abc import Collection
from dataclasses import dataclass
from datetime import datetime
from typing import Any

from .tank import is_low, low_text
from .types import Reason

DAYS_LEFT = ("days_left", "days_left_low", "days_left_high", "days_left_boiler_only")


@dataclass(frozen=True, slots=True)
class LastGood:
    at: float  # when it was worked out
    view: dict[str, Any]  # `Tank.view`
    alerts: list[Reason]  # the oil alerts that were up
    tank: dict[str, Any]  # `Tank.dump`, for when the saved tank can't be read

    def view_at(self, now: float) -> dict[str, Any]:
        """The view, stale, with the days since taken off the days left."""
        gone = max(0.0, now - self.at)
        view = {**self.view, "stale": True}
        for key in DAYS_LEFT:
            view.setdefault(key, None)  # saved before there was one
            if view[key] is not None:
                view[key] = max(0, round(view[key] - gone / 86400))
        if view["age_s"] is not None:
            view["age_s"] += round(gone)
        return view

    def alerts_at(self, now: float) -> list[Reason]:
        """The alerts that were up, and `oil.low` if the oil has run low since."""
        view = self.view_at(now)
        low, left = is_low(view, any(a.code == "oil.low" for a in self.alerts))
        kept = [a for a in self.alerts if a.code != "oil.low"]
        return [Reason("oil.low", low_text(view), None, {"days_left": left})] * low + kept

    def dump(self) -> dict[str, Any]:
        alerts = [[a.code, a.message, a.values] for a in self.alerts]
        return {"at": self.at, "view": self.view, "alerts": alerts, "tank": self.tank}

    @classmethod
    def restore(cls, data: Any) -> LastGood | None:
        """What was saved, or None when it isn't usable."""
        try:
            alerts = [Reason(str(c), str(m), None, dict(v)) for c, m, v in data["alerts"]]
            last = cls(float(data["at"]), dict(data["view"]), alerts, dict(data["tank"]))
            if not math.isfinite(last.at):
                return None
            last.alerts_at(last.at)
            fault_alert(last)
        except (TypeError, ValueError, LookupError, OverflowError):
            return None
        return last


def fault_alert(last: LastGood | None, faults: Collection[str] = ("figures",)) -> Reason:
    """`oil.fault`, worded for what fails: the `figures` or a `reading`, the `saved` records,
    the last `day`, or only the `costs`."""
    check = "Check the level at the tank, and Radiate's log for the cause"
    if not {"figures", "reading"}.isdisjoint(faults):
        text = "Radiate can't work out the oil figures. "
    elif "saved" in faults:
        text = (
            "Radiate's saved oil records can't be read, so it is measuring oil use again. "
            "Days of oil left may be missing or out for a few days. "
        )
    elif "day" in faults:
        text = (
            "Radiate couldn't record the last day's oil use, so oil use and days of oil left "
            "may be out. "
        )
    else:
        text, last = "Radiate can't work out the oil costs. ", None
        check = "Check Radiate's log for the cause"
    if last is not None and last.view["measured_at"] is not None:
        day = datetime.fromisoformat(last.view["measured_at"])
        level = f"{last.view['level_litres']:,} L"
        text += f"The last known level was {level} on {day.day} {day:%B}. "
    return Reason("oil.fault", f"{text}Heating carries on as normal. {check}")
