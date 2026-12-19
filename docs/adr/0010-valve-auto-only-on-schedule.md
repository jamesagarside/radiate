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

- **Pros:** no fighting, far fewer writes, and no false alerts. Full schedule fallback whenever the house is on its schedule, including overnight.
- **Cons:** if Radiate stops while a room is off its schedule (heating, preheating, an override, someone away), that valve keeps its last setpoint until Radiate or a person changes it.

### B. Always use `heat`

- **Pros:** simplest.
- **Cons:** no valve follows its schedule after a crash. In the simulator, a crash at midday then leaves the house at 16 °C all evening.

### C. Keep asking for `auto` and accept the fighting

- **Pros:** no change.
- **Cons:** everything in the context above, for a fallback that works one minute in six.

## Decision

A. Radiate wants `auto` when its setpoint equals the one the mirrored schedule has now, and `heat` otherwise. In `auto` it doesn't write the setpoint, because the valve sets its own. If the valve then reports a different setpoint for two minutes (its clock is wrong, or it lost the schedule), Radiate writes its own setpoint in `heat` and waits an hour before it tries `auto` again.

A rejected setting is also retried once an hour, and its alert clears as soon as the valve reports the value.

## Consequences

- A valve that was off its schedule when Radiate stopped holds its last setpoint. A room that was heating stays at its target plus about 0.5 K. A room held low for an absence stays low. The Shelly watchdog still runs the boiler on its windows.
- `drivers/z2m.py` `TrvWriter.plan` takes the schedule's current setpoint, from `scheduled_setpoint`. The simulated valve follows the same rule, so the crash tests in `tests/sim` cover it.
- Home Assistant shows these valves in `heat` while Radiate holds them off their schedule. That is expected.

## Revisit if

- A firmware or converter update lets a TRVZB hold a manual setpoint in `auto` until the next transition, or adds a temporary override that ends by itself.
- A real outage leaves a room at a setpoint that matters. A valve that Radiate holds low for an absence is the case to watch.
