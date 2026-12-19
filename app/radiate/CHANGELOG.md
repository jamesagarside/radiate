# Changelog

## Unreleased

### Added

- Radiate now reports the time it couldn't read the boiler relay (`relay_unread_s`). Above 10 minutes in a day it raises an alert, and with other missed time it marks the day as partial. Before, a day with the Shelly offline for 12 hours looked complete.
- Burner starts: how often the burner itself lit, per day, in the busiest hour and in the last hour, and how many of those were relights inside one call for heat, counted call by call. A new suggestion says when the boiler's own thermostat keeps stopping and relighting the burner. How Radiate runs the boiler hasn't changed.
- An alert when burner metering is marginal: the channel reads too close to the **Firing above** threshold, or has been on for 24 hours and has never read as firing. Metering that stops seeing the burner for 24 hours of relay time is no longer trusted, and the day falls back to relay time.
- A warning when the nozzle rating doesn't fit the boiler's output, most often a nozzle size in US gal/h entered as litres per hour. The setting's help now has the conversion.
- Raw data and OpenTelemetry series for the hot-water burner, hot-water power and oil level. The heating burner series is now filled from the Shelly too.
- `GET /api/v1/health` returns `last_tick_age_s`, and status 503 when no tick has finished for 5 minutes, so a container's liveness probe can restart a stalled server.
- Oil used per day, measured from the fall in tank level, with a low and a high figure. Days of oil left now come from it and have a low and a high figure too. Until the tank has fallen far enough to measure, they still come from the boiler's metered use. If you've named another appliance on the tank, you only get the high figure until then.
- The boiler's share of the oil, and what something else used.
- Oil appliances. If a range cooker shares the tank, name it in **Settings** > **Oil tank**. Radiate works out what it uses a day, and what it and the boiler each cost a day and this month. When you turn it off, use its switch in the same place, and days of oil left change at once.
- The oil price, set in Settings or sent by Home Assistant. Each day keeps the price it had. If Home Assistant stops sending it for a day, Radiate goes back to the price in Settings and says so there. A price that looks like pence or cents gets a warning.
- Days of oil left for the boiler alone, which is how long the oil lasts with the range cooker off.
- Oil alerts: oil running low (under 21 days), a sudden drop in the tank, no tank reading for a day or one that has stopped changing, and a tank that falls faster than the boiler burns, which is another appliance or a leak. Another alerts you when oil goes that neither the boiler nor a named appliance explains, so a leak is still reported. In simulation a leak of 30 L a day was found within a week. If you give the appliance's rated use, Radiate also tells you when what it learned is above that, which can be a small leak that was there from the start.
- An alert when Radiate can't work out the oil figures. The last known level, the days left and any oil alerts stay in place until it can.
- Tank settings: capacity, a reserve to leave out of days left, the sensor's step, the oil price, and the other appliances.
- An **Oil** page: the level and its age, days of oil left with a range, what the boiler and each other appliance use and cost a day, today and this month, deliveries, and a chart of the last 60 days. Each figure says what it covers and whether it's measured, worked out from other figures or an estimate. An appliance's on and off switch is there too, with the days left when it's off.
- An oil tank section in the Home Assistant dashboard that Radiate generates, once it has had a tank level. `radiate dashboard` reads the house file only, so it can't show the level: copy the dashboard from **Settings** > **Home Assistant** instead.
- `GET /api/v1/oil-tank/levels`: the tank's level each day, for up to 120 days.
- Daily totals for heating plus hot water: burner hours, litres and kWh. The telemetry schema is now 1.2, and its oil consumed metrics use the totals.

### Fixed

- A restart no longer makes Radiate forget that burner metering works, which counted relay time as burner time until the next burn. Under 10 minutes of relay time in a day no longer marks the whole day `mixed`.
- Relay time no longer counts as burner time while the no-heat alert is up, so a boiler lockout or an empty tank doesn't add hours of oil that was never burned. If metering doesn't show that the burner is off, the day is marked as partial, because the time before the alert still counts. `no_heat_s` says how long was left out.
- A failed tick or a failed save no longer stops the control loop. Radiate logs it, tries again, and raises an alert after 3 failures in a row.
- Radiate saves its state when it's stopped with SIGTERM, as Docker, Kubernetes and systemd do. It also saves about every minute, not every 5, so a crash loses about a minute of the day's figures.
- The whole gap after a restart now counts as time Radiate didn't see. Before, up to 5 minutes of it went unreported.
- The App tells Home Assistant about itself once its server is listening. Before, Home Assistant could look for the server too early on a first start and drop the discovered integration.
- The App's options show their names and descriptions. A mistake in the translation file stopped them loading.
- A request whose JSON is nested too deeply gets a 400 reply. It got a 500.
- Stopping the server takes under a second with the web UI open. It took 10, which is when Docker kills a container.

### Changed

- Saved state is now format 4. Radiate brings 1.2.0's state forward with everything it has learned. If you go back to 1.2.0, it can't read the new format, so it learns again from the recorded history.
- Hardening: settings changed in the web UI or through the API are used exactly as written. `${NAME}` is replaced from the environment only in the house file, and error messages and logs show the variable's name, not its value. If you typed `${NAME}` into a setting in the web UI, enter the value itself or go back to the house file's. Radiate's log names any setting this affects when it starts.
- The tank level counts how long each reading stood, so it follows the tank sooner. A repeat of the same level counts as a reading, and the last level is kept, marked stale, when readings stop, while days left count down. You need the next radiate-ha release for repeats to arrive.
- A refill has to hold for 3 hours before Radiate records it, and one that goes back within 3 days without any reading changing is removed as a sensor fault.
- The daily levels 1.2 saved are too coarse to measure from, so for the first days after this update days left come from a rough rate with a wide range. New days replace it, usually within a week. The firing hours and refills 1.2 saved are kept.
- The learned burn rate allows for another appliance on the tank, and a day that wasn't metered throughout no longer starts it again. It also has to be precise enough to trust, so it can take longer than 21 days.

## 1.2.0

### Added

- For a standalone server, sign in from Home Assistant. The App doesn't need this: its sidebar panel opens through Home Assistant's own sign-in, and it has no public address for a ticket to name. Radiate's panel in the Home Assistant sidebar now signs you in as your Home Assistant user, with no second password ([ADR-0009](https://github.com/jamesagarside/radiate/blob/main/docs/adr/0009-home-assistant-sign-in-ticket.md)). The radiate-ha integration hands the panel a sign-in ticket that is signed, lasts 60 seconds and works once. Radiate exchanges it for a normal session. Home Assistant admins become Radiate admins and everyone else household, unless you say otherwise. The panel needs radiate-ha 1.2.0 or later.
- New `auth.home_assistant` settings, for a standalone server: `url` (your Home Assistant address, the only page allowed to frame Radiate), `admin_role` and `user_role` (`admin`, `household`, `viewer` or `none`), and `session_hours` (12 by default). It needs `auth.public_url` and `RADIATE_TOKEN`. Keep a local admin for when Home Assistant is down.
- Sign-ins from Home Assistant and their refusals go in the security log, with the Home Assistant user ID as `user.id`. The telemetry schema is now 1.1, which only adds to 1.0.

## 1.1.0

### Added

- Oil tank level from Home Assistant (`POST /api/v1/oil-tank`). Radiate takes the median of a day's readings as the level, records refills, forecasts the days of oil left and learns the burner's real burn rate after three weeks of readings. The tank never changes how the heating runs.

## 1.0.0

The first stable release. Radiate has run a real house since November 2026: eight Sonoff TRVZB valves through Zigbee2MQTT, and an on/off oil boiler switched by a Shelly 2PM Gen4. Other valves and relays are untested, and this App has only run in demo mode. A new configuration starts in dry run, which reads devices and writes nothing.

### Control

- Balances radiators by limiting how far each smart valve opens, so rooms near the boiler don't take all the hot water.
- Learns how each room heats and cools, and how long hot water takes to reach each radiator. Learned state survives upgrades.
- Calls the boiler only when rooms need heat, with a minimum burn and rest time to stop short cycling.
- Keeps the hot-water store to its own schedule, with a boost.
- Two demand modes: Eco (the default), which heats rooms by how they're used, and Comfort. You can change them while Radiate runs.
- Quiet hours: no heating overnight except frost protection.
- Preferred heat sinks and an opening hold, for where the hot water goes when the boiler runs on.
- Fails warm: a missing or doubtful input, such as a phone that stops reporting, never lowers the heating. Uncertain presence counts as home.
- Pauses learning in a room while an open fire or range cooker heats it.
- Safe mode: if sensors or the broker go quiet, Radiate hands the boiler to the Shelly watchdog.
- Resets what it learned in dry run when it takes over the boiler.

### Setup

- A setup wizard in the web UI for your household: who lives there, which rooms they use, and when. Radiate builds the heating schedules from your answers.
- Link each person to a Home Assistant `person` entity, so Radiate knows when they're away.
- Drag the edge of a warm period in the week view to adjust one room without changing the routine.
- `radiate discover` drafts your configuration from the devices Zigbee2MQTT knows.
- Suggestions for the house from what Radiate has learned.

### Watching and checking

- A web UI built around a model of the house, with each room's temperature, target and valve, why Radiate made each decision, and its model of the room in plain words. A Guide explains the rest.
- A Devices view with each device's battery, signal and network route.
- A Savings view, which compares the oil the boiler used each day with a baseline, alongside how warm the rooms in use were.
- Every tick is recorded. `radiate replay` shows what Radiate would have done during a dry run, `radiate bootstrap` relearns room models from that history, and the Raw data view shows each series.
- Oil and runtime estimates, stuck and leaking valve alerts, and boiler lockout detection. Radiate says when the boiler relay can't be reached or the Shelly wants a password.
- Metrics, the daily summary and savings export to Elastic or over OpenTelemetry, with a versioned telemetry schema.

### Security

- Optional user login: local passwords, OpenID Connect and SAML.
- Three roles: admin, household (day-to-day control, no settings) and viewer, with one permission table for every route.
- A security audit log.

### Home Assistant

- Runs as a Home Assistant App, with the web UI in the sidebar.
- Install the [radiate-ha](https://github.com/jamesagarside/radiate-ha) integration 1.0.0 or later for climate entities, sensors, services and away. It can also send an outdoor temperature from a weather entity or sensor.
- Settings in the web UI gives you a Home Assistant dashboard for your house, with Overview, Rooms and Analysis views, to copy or download.

### Standalone server

- A server image for amd64 and arm64 at `ghcr.io/jamesagarside/radiate`.
