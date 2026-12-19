# ADR-0010: A valve stays in `auto` only while its schedule agrees with Radiate

- **Status:** Proposed (built, pending the owner's review)
- **Date:** 2026-12-19
- **Deciders:** owner (pending)
- **Evidence:** the Zigbee2MQTT log and recorded ticks of the reference install, 8 to 19 December 2026, described below; [spec 4.5](../spec.md#45-actuation-governed-mode)

## Context

Radiate copies each room's schedule into its TRVZB (the schedule mirror) and asked for `system_mode: auto` all the time, so that a valve would follow its schedule if Radiate stopped. The spec left one question open: does a setpoint written in `auto` hold until the next schedule transition?

It doesn't. On the reference install:

- A TRVZB in `auto` that is sent `occupied_heating_setpoint` changes to `heat` in the same second.
- A TRVZB that enters `auto` takes its schedule's setpoint straight away.
- A TRVZB left alone in `auto` follows its schedule. Four valves stayed in `auto` for about 2.5 hours, and the dining room, kitchen and stairs valves moved from 12 to 14 °C by themselves.

So whenever Radiate's setpoint differed from the valve's own schedule, the two fought: `heat` for five minutes, `auto` for one, then `heat` again, for as long as they differed. All eight valves did this, on old and new firmware. The valve stopped heating for a moment each time it entered `auto`, the writes used its battery, and when the timing was unlucky the mode never matched when Radiate checked it. After three attempts Radiate raised `driver.write_failed` for `system_mode`, paused learning in that room and never tried again.

The fallback was weaker than it looked, too. While the setpoints differed, the valve was in `auto` for only about one minute in six.

## Options

### A. Ask for `auto` only while the two setpoints agree

While they differ, the valve holds Radiate's setpoint in `heat`.

- **Pros:** no fighting, far fewer writes, and no false alerts. Full schedule fallback whenever the house is on its schedule.
- **Cons:** if Radiate stops while a room is off its schedule, that valve keeps its last setpoint until Radiate or a person changes it. That covers heating, preheating, an override, someone away, and every quiet hours window where the night setpoint is above the 12 °C damp floor.

### B. Always use `heat`

- **Pros:** simplest.
- **Cons:** no valve follows its schedule after a crash. In the simulator, a crash at midday then leaves the house at 16 °C all evening.

### C. Keep asking for `auto` and accept the fighting

- **Pros:** no change.
- **Cons:** everything in the context above, for a fallback that works one minute in six.

## Decision

A. Radiate wants `auto` when its setpoint equals the one the mirrored schedule has now, and `heat` otherwise. In `auto` it doesn't write the setpoint, because the valve sets its own. If the valve then reports a different setpoint for two minutes (its clock is wrong, or it lost the schedule), Radiate writes its own setpoint in `heat` and waits an hour before it tries `auto` again. With no schedule to compare with, it uses `heat`.

In quiet hours Radiate also leaves `auto` five minutes before the valve's schedule changes to a setpoint Radiate won't follow. Otherwise the valve would open by itself at that minute and Radiate would close it again a minute later.

A rejected setting is also retried once an hour, and its alert clears as soon as the valve reports the value.

## Consequences

This weakens the fallback when Radiate stops while it holds a room off its schedule. The valve keeps the last setpoint it was sent, for as long as Radiate is down.

**Held low.** This is the costly case, and it can happen every night. In quiet hours Radiate holds each room at 12 °C or its setpoint, whichever is lower. The default night temperature is 14 °C, so with quiet hours on, every valve sits in `heat` at 12 °C for the whole window. The reference install avoids it only because its night temperature is 12 °C too. A room held low for someone away is the same case, at any hour. The Shelly watchdog still fires the boiler on its windows, but the valves stay nearly shut and most of that heat goes round the bypass.

In the simulator (5 days, 3 measured, seed 1, with seed 2 in brackets, 16 °C night setpoint, 1 to 7 °C outside), where Radiate never comes back:

| Radiate stops | Comfort deficit (K·h) | Coldest room (°C) |
|---|---|---|
| Never, quiet hours 22:30 to 06:00 | 167 (165) | 12.4 (12.5) |
| At midday, on schedule | 311 | 12.7 |
| At midday, on schedule, quiet hours set | 372 | 12.6 |
| At 02:00 in quiet hours | 1028 (1024) | 8.1 (8.1) |
| At midday, with the house held at 12 °C for an absence | 1008 (1042) | 8.6 (8.1) |
| Smart TRVs without Radiate | 315 | 14.7 |

The rooms stay above the 7 °C frost threshold at these outdoor temperatures. Nothing guarantees that in colder weather.

**Held at the frost threshold.** The default whole-house absence is colder still. When everyone has set an away until, `everyone_away` defaults to `frost`, and Radiate holds every valve in `heat` at 7 °C. If it then stops, nothing raises them again, and its own frost protection has stopped too. The table gives the coldest room when Radiate stops for good half a day into the hold. Each range covers the fixed, owner and household schedules and holds that start at different times of day (6 days, seed 1).

| Outdoor mean (°C) | As built (°C) | Design 2 below (°C) |
|---|---|---|
| 4 | 5.1 to 5.3 | 5.9 to 9.5 |
| −2 | 2.8 to 3.0 | 3.2 to 6.0 |
| −6 | 1.2 to 1.4 | 1.6 to 3.7 |

With Radiate running, the same hold bottoms out at 6.4 to 6.6 °C. Pipes in an outside wall or an unheated space can be colder than the room, so the colder rows are a risk to the house.

Until design 2 exists, the mitigation is to find out that Radiate has stopped. Set up an alert for it before a winter absence, for example a Home Assistant automation that notifies you when Radiate's entities have been unavailable for 15 minutes. It can't tell you about a fault that takes Home Assistant down as well. Radiate doesn't set this up for you.

**Held high.** A room that was calling stays at its target plus about 0.5 K. Two cases go higher: a valve Radiate has nudged because it stayed idle can be held at up to its target plus 3 K (`TRV_NUDGE_MAX_K`), and a heat sink at its reading plus 1 K. The watchdog's windows limit how long the boiler runs for them.

**Elsewhere.**

- `drivers/z2m.py` `TrvWriter.plan` takes the schedule's setpoint now (`scheduled_setpoint`) and, in quiet hours, five minutes ahead (`upcoming_setpoint`).
- The simulated valve follows the same rule. `tests/sim` has a crash at midday on schedule, and one at 02:00 in quiet hours that records the cost above.
- Home Assistant shows these valves in `heat` while Radiate holds them off their schedule. That is expected.

## Safer designs, for the owner to decide

Neither is built. The figures are for the 02:00 crash above, seed 1 (seed 2).

1. **Rest on the valve's own schedule in quiet hours.** The boiler is off then, so the valve can stay in `auto`. The crash costs 359 (355) K·h and the coldest room is 12.7 °C. Comfort with Radiate running is no worse: 163 (159) K·h against 167 (165). The cost is that a valve can move at night, when its room falls below the night setpoint and when its schedule starts the fixed preheat, and a frost burn would heat those rooms too. It doesn't help rooms held low for an absence: their valves would open for the weeks with everyone at home.
2. **Write Radiate's setpoint into today's schedule.** The valve stays in `auto`, and the setpoint Radiate holds replaces today's current entry until the schedule's next change. If Radiate stops, the next change brings the valve back. The 02:00 crash costs 383 (374) K·h, and the absence case 465 (472). It covers every off-schedule case, but it isn't a full cure for a frost hold in a cold snap: rooms recover, and the coldest one can still get within 1 °C of the figure as built (the table above). It needs a test on one valve first: whether a TRVZB in `auto` applies a rewritten day at once, whether six changes a day are enough, and what the extra schedule writes do to its battery and memory.

## Revisit if

- A firmware or converter update lets a TRVZB hold a manual setpoint in `auto` until the next transition, or adds a temporary override that ends by itself.
- The owner picks one of the safer designs, or a real outage leaves a room at a setpoint that matters.
