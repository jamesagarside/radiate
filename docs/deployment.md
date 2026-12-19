# Deployment

This page covers every way to run Radiate today. Radiate has only run with Sonoff TRVZB valves and a Shelly 2PM Gen4, so run a new house in dry run first and follow the one-valve rollout in [configuration](configuration.md#bring-radiate-in-gradually).

| Way to run | For | Status |
|---|---|---|
| [From source](#from-source-with-uv) | Development, trying the demo | Used day to day by contributors |
| [Standalone Docker](#standalone-docker) | Any Linux host without Home Assistant | Image published to `ghcr.io/jamesagarside/radiate` for amd64 and arm64 |
| [Raspberry Pi](#raspberry-pi) | A small dedicated box | Not tested on a Pi yet |
| [Home Assistant App](#home-assistant-app) | Home Assistant OS and Supervised installs | Demo mode tested; real devices untested |
| [HACS integration](#hacs-integration) | Entities and services in Home Assistant, for any of the above | Tested with the Home Assistant test harness |
| [Online demo](#online-demo) | A first look, nothing to install | Published to GitHub Pages from `main` |

Whichever way you run it, the server listens on port 8099 and serves the web UI and the API there.

## What a real install needs

The demo needs nothing else. To run a real house you also need:

- An MQTT broker, such as Mosquitto, and Zigbee2MQTT publishing to it, with availability turned on.
- Sonoff TRVZB valves on firmware 1.2.1 or later, and room temperature sensors, paired in Zigbee2MQTT.
- Optionally, a Shelly 2PM Gen4 at the boiler: switch 0 for central heating demand, switch 1 for the hot-water store. Have a qualified engineer (OFTEC, for oil) do the boiler wiring.
- A configuration file describing your house. Draft it from your Zigbee2MQTT devices with `radiate discover` (see [Start from your devices](configuration.md#start-from-your-devices)), or start from [`examples/reference-house.yaml`](../examples/reference-house.yaml).

## From source with uv

You need Python 3.12 or later (CI uses 3.13) and [uv](https://docs.astral.sh/uv/).

```bash
git clone https://github.com/jamesagarside/radiate.git
cd radiate
uv venv && uv pip install -e ".[server]"
```

Use `".[dev]"` instead if you also want the tests and ruff. See [CONTRIBUTING.md](../CONTRIBUTING.md).

You don't need Node. The web UI is built from `web/` into `src/radiate/web`, and that build is committed, so the server, the wheel, the Docker image and the Home Assistant App all serve it as it is. You only need Node 20 to change the UI; see [Change the web UI](#change-the-web-ui).

Run the demo, a simulated house at 60 times real time:

```bash
.venv/bin/radiate serve --demo --speed 60
```

Run your own house. Draft the file from Zigbee2MQTT's device list, then check it; the server starts in dry run unless the file sets `house.dry_run: false`:

```bash
.venv/bin/radiate discover --host 192.0.2.20 --username radiate --out radiate.yaml
.venv/bin/radiate check-config radiate.yaml
.venv/bin/radiate serve --config radiate.yaml
```

`radiate serve` options:

| Option | Default | Meaning |
|---|---|---|
| `--demo` | | Drive the simulated reference house. Use exactly one of `--demo` and `--config` |
| `--config FILE` | | Drive real devices described in `FILE` |
| `--dry-run` | off | Force dry run whatever the file says |
| `--data-dir DIR` | `house.data_dir` | Keep `radiate.db` in `DIR` instead |
| `--speed N` | 60 | Demo only: simulated minutes per real minute |
| `--demo-days N` | 0 | Demo only: start N simulated days in, with the example household set up, so closed days, savings and learning already have a history. Takes about half a second per day before the server starts |
| `--host HOST` | `0.0.0.0` | Address to listen on |
| `--port PORT` | 8099 | Port to listen on |

Radiate keeps its state in `radiate.db` inside `house.data_dir`, which defaults to `./data` relative to the directory you start it from. See [Data, backups and upgrades](#data-backups-and-upgrades).

To compare Radiate with plain smart TRVs in the simulator, run `.venv/bin/radiate sim --days 5`. To compare `eco` with and without room use, `comfort` and a plain heating timer, run `.venv/bin/radiate sim-efficiency` (see [simulation](simulation.md#room-use-in-eco)).

## Standalone Docker

The `Image` workflow (`.github/workflows/image.yml`) publishes the image to `ghcr.io/jamesagarside/radiate` for `linux/amd64` and `linux/arm64`:

| Tag | Built from |
|---|---|
| `main` | The latest commit on `main` |
| `sha-<12 hex>` | That commit, on `main` or on a pull request branch in this repository |
| `0.2.0`, `0.2` | A release tag |
| `pr-<number>` | The latest commit on that pull request |

Pull it and tag it as `radiate` to use the commands below unchanged:

```bash
docker pull ghcr.io/jamesagarside/radiate:main
docker tag ghcr.io/jamesagarside/radiate:main radiate
```

For a long-running install, pin the digest rather than a tag, for example `ghcr.io/jamesagarside/radiate:sha-0123456789ab@sha256:...`. `docker buildx imagetools inspect` prints it.

To build it yourself instead, from the repository root:

```bash
docker build -t radiate .
```

The image runs the demo at real-time speed by default:

```bash
docker run --rm -p 8099:8099 radiate
```

To see the demo faster, override the command:

```bash
docker run --rm -p 8099:8099 radiate radiate serve --demo --speed 60
```

### Run your own house in Docker

1. Put your configuration file in a folder on the host, for example `/srv/radiate/radiate.yaml`. To draft it from your Zigbee2MQTT devices, run discover in the container with `RADIATE_MQTT_PASSWORD` set in your shell. It only reads from the broker, and the draft still needs the checks in [Start from your devices](configuration.md#start-from-your-devices):

   ```bash
   docker run --rm -v /srv/radiate:/out -e RADIATE_MQTT_PASSWORD \
     radiate radiate discover --host 192.0.2.20 --username radiate --out /out/radiate.yaml
   ```

2. In the file, set `house.data_dir: /data` so state goes to a volume, and set `mqtt.host` to an address the container can reach. `localhost` inside the container is the container itself.
3. Put secrets in an env file, for example `/srv/radiate/radiate.env`, and refer to them from the configuration file as `${NAME}`:

   ```bash
   RADIATE_MQTT_PASSWORD=change-me
   RADIATE_SHELLY_PASSWORD=change-me
   ```

4. Check the configuration inside the container:

   ```bash
   docker run --rm \
     -v /srv/radiate/radiate.yaml:/config/radiate.yaml:ro \
     --env-file /srv/radiate/radiate.env \
     radiate radiate check-config /config/radiate.yaml
   ```

5. Start the server:

   ```bash
   docker run -d --name radiate --restart unless-stopped \
     -p 8099:8099 \
     -v /srv/radiate/radiate.yaml:/config/radiate.yaml:ro \
     -v radiate-data:/data \
     --env-file /srv/radiate/radiate.env \
     radiate radiate serve --config /config/radiate.yaml
   ```

   To force dry run whatever the file says, add `--dry-run` to the end of the command.

6. Watch the log with `docker logs -f radiate`. In dry run, each write Radiate would have made appears as a `dry run: would publish` line. The web UI shows a **Dry run** notice with the number of held-back writes and the latest five.

The container makes outbound connections to the MQTT broker and the Shelly, so the default bridge network works as long as the host can reach both.

### Environment variables

| Variable | Meaning |
|---|---|
| `RADIATE_TOKEN` | If set, every `/api/` request except `/api/v1/health` needs the header `Authorization: Bearer <token>`. The WebSocket at `/api/v1/stream` also accepts it as the first message, `{"token": "<token>"}` |
| `RADIATE_ELASTIC_URL`, `RADIATE_ELASTIC_API_KEY` | Turn on [Elastic export](#elastic-export) |
| `RADIATE_OTLP_ENDPOINT`, `RADIATE_OTLP_PROTOCOL` | Turn on the [OpenTelemetry export](#opentelemetry-export) when the house file has no `export.otlp` section (the App and the demo) |
| `RADIATE_OTLP_API_KEY` | The OpenTelemetry export's API key, when `export.otlp` gives neither `api_key` nor `api_key_file` |
| `RADIATE_INGRESS_IP` | Set by the Home Assistant App only. Requests from this address with an `X-Ingress-Path` header skip the token check and any login |
| `RADIATE_WEB_DIR` | Serve the web UI from another folder, such as a build of a branch's `web/` |
| Any name used as `${NAME}` in the configuration file | Substituted when the file loads |

We recommend setting `RADIATE_TOKEN` on a standalone install. The built-in web UI then shows a sign-in card the first time you open it. Enter the token, and the browser keeps it in its local storage, so you sign in once per browser. The UI sends it as a Bearer header, and as the first message on the live WebSocket, because browsers cannot set headers there. The token never goes in a URL, so it stays out of access and proxy logs. To sign out, clear the site data for Radiate in your browser.

The token stops casual access, but the server speaks plain HTTP. Keep port 8099 on a trusted network and never expose it to the internet. Through Home Assistant ingress the sidebar panel needs no token, and the UI never asks for one.

To check the server is up, request `http://HOST:8099/api/v1/health`, which needs no token. It returns `{"ok": true, "last_tick_age_s": 12.3}` while the control loop runs, and status 503 with `"ok": false` when no tick has finished for 5 minutes. You can use it as a container's liveness probe.

For more than one person, or for single sign-on, turn on [user login](#user-login) instead of sharing the token.

## User login

Login gives each person their own account, and lets people sign in with a password, with OpenID Connect (OIDC) or with SAML. It is off until you add an `auth` section with `enabled: true` to the house file (see [configuration](configuration.md#auth)). The decision and its security reasoning are in [ADR-0006](adr/0006-user-login.md).

With login on:

- The web UI sends anyone without a session to `/login`. The header gets an account menu with the person's name, role and Sign out.
- `RADIATE_TOKEN` keeps working for the Home Assistant integration and scripts, unchanged. If it is empty, only signed-in people get in.
- Home Assistant ingress keeps working without a login, as before.
- Admins can change anything. Viewers can see every view and change nothing.

### Add the first person

Radiate never creates an account from the browser, so whoever reaches the page first can't take over the heating. The login page shows the command to run instead. Run it where Radiate runs, with the same `--config` (or `--data-dir`) as the server:

```bash
radiate users add alex --role admin --config /config/radiate.yaml
```

It asks for the password twice. In Docker, run it inside the container with `docker exec -it radiate radiate users add alex --role admin --config /config/radiate.yaml`. Passwords are 10 to 1024 characters. For scripts, pipe the password in with `--password-stdin`.

| Command | What it does |
|---|---|
| `radiate users list` | Everyone who can sign in with a password, and their role |
| `radiate users add NAME --role admin` | Add someone. Roles are `admin`, `household` (day-to-day control, no settings) and `viewer` (read only; `readonly` also works). The role defaults to `viewer` |
| `radiate users add NAME --role household` | Add someone who can change temperatures, away, fires and boosts but not settings |
| `radiate users reset-password NAME` | Set a new password, for a forgotten one. Their sessions end |
| `radiate users set-role NAME --role household` | Change a role. Their sessions end |
| `radiate users remove NAME` | Remove someone. Their sessions end |

The commands write to `radiate.db` directly, so they work while the server runs and take effect on the next request. If a single sign-on provider is down, add a local admin this way. Each change goes in the [security log](#security-log), and a running server sends it to the OpenTelemetry export at its next tick.

### Failed logins

Five wrong passwords for one username, or 20 from one address, within 15 minutes lock that username or address until 15 minutes after the oldest failure. The login page says how long to wait. The lock is in memory, so a restart clears it.

### From Home Assistant's panel

With `auth.home_assistant` set ([configuration](configuration.md#auth), [ADR-0009](adr/0009-home-assistant-sign-in-ticket.md)), radiate-ha's sidebar panel signs people in as their Home Assistant user: an admin there is an admin here, anyone else household, unless `admin_role` and `user_role` say otherwise. No password is asked for.

- `RADIATE_TOKEN` must be set: radiate-ha and Radiate both derive the ticket key from it. Changing the token stops tickets issued before the change, not sessions already started.
- `auth.public_url` must be the address the panel frames, exactly.
- Only Home Assistant's address may frame Radiate once this is on.
- Radiate and Home Assistant must be on the same site (for example both under `example.org`), or the browser won't send Radiate's cookie inside the frame.
- Keep a local admin. When Home Assistant is down there is no panel, but Radiate's own address still offers the password sign-in.
- A Home Assistant sign-in lasts `session_hours` (12 by default), then the panel signs in again without asking. `radiate users` doesn't list or end these sessions; removing someone from Home Assistant ends their access within that time.

### Behind a reverse proxy

Login is only safe over HTTPS. Radiate doesn't terminate TLS itself, so put a reverse proxy such as Caddy, Traefik or nginx in front of it, and keep port 8099 off the internet.

- Set `auth.public_url` to the address people use.
- List the proxy's address in `auth.trusted_proxies`. Radiate then believes the proxy's `X-Forwarded-For` (for rate limiting by the real client address), `X-Forwarded-Proto` (to mark the cookie `Secure`) and `X-Forwarded-Host`. From any other address, these headers are ignored, so nobody can fake them by reaching port 8099 directly.
- Pass WebSocket upgrades through for `/api/v1/stream`.

### Security log

Radiate keeps a security log ([ADR-0008](adr/0008-security-audit-log.md)) whether or not login or the export is on: every sign-in and sign-out, every refused sign-in with its reason (`bad_password`, `unknown_user`, `rate_limited`, and for single sign-on `bad_state`, `bad_signature`, `wrong_issuer`, `wrong_audience`, `expired`, `not_permitted` and others), sessions that expired or were ended by a password, role or account change, refused requests (no credentials, a wrong API token, an unknown session, a role too low, a missing CSRF token, another site's page), lockouts starting and ending, `radiate users` changes, who changed the settings, the household, the layout or learning, who changed the heating mode or the demand mode (Eco or Comfort), who used a day-to-day control (a setpoint hold, Fire lit, a hot-water boost, Away or Home; turn this off with `auth.audit_controls: false`, live from the Settings view), and at every start whether login is on, which methods, and whether an API token is set.

Each event says who (the username) and from which address. Behind a reverse proxy, list it in `auth.trusted_proxies` so the address is the client's and not the proxy's; this works with login off too. No event holds a password, token, session ID, CSRF token or any other secret. A settings change in the Settings view names the settings, never their values. A mode change and each household setting changed (such as a room adjustment from the week view) name the setting with its old and new values, except changes to the people, which name no one.

A refused sign-in with a username that matches no account records a keyed hash of the name, shown as `unknown:` and the hash, and sent as OpenTelemetry's `user.hash`, never what was typed, as that is often a password typed in the wrong box. The key is `audit.key` in the data directory, made on first start and readable only by Radiate's user. The same mistyped name always gives the same hash, so repeats can still be counted. A refused sign-in for an existing account names the account.

It goes to three places:

- The `audit_log` table in `radiate.db`, kept for `auth.audit_days` (90 by default) and at most 100,000 events. Admins see it in the web UI as the **Security log**, the last section of the Settings tab, with filters for refused or allowed and for one user, and through `GET /api/v1/audit`.
- The process log, one line per event on the `radiate.security` logger, at INFO, or WARNING for a refusal. Each line is `key=value` pairs with the message last, values quoted as JSON strings where needed, so a log shipper can parse it:

  ```text
  2026-11-24 09:12:03,412 WARNING radiate.security: event=radiate.security.login.failed action=login outcome=failure event.category=authentication event.type=start user.name=alex client.address=192.0.2.10 radiate.auth.method=password error.type=bad_password message="Sign-in refused for alex: wrong password"
  ```

- The [OpenTelemetry export](#opentelemetry-export), as `radiate.security.*` log records with ECS's `event.category`, `event.type` and `event.outcome`, when the export is on. Set `export.otlp.security: false` to keep them out of the export; the table and the process log still have them.

Refusals of one kind from one address within a minute are folded into one event with a count, so a password-guessing run or a misconfigured client can't fill the disk. Writing the log never holds up or fails a request or the control loop; if the database can't be written, Radiate logs one warning and carries on.

### Single sign-on

For OIDC, register Radiate with your provider (Authentik, Keycloak, Authelia, Microsoft Entra ID, Google and others) as a confidential client using the authorization code flow, with the redirect URI `<public_url>/auth/oidc/callback`. Put the client secret in an environment variable or a secret file, never in the house file itself. OIDC needs nothing beyond the standard install.

For SAML, give your identity provider Radiate's metadata at `<public_url>/auth/saml/metadata`, or its entity ID (the same URL) and assertion consumer service (`<public_url>/auth/saml/acs`). The provider must sign assertions with SHA-256 or stronger.

SAML needs an optional extra, because it depends on the native libxml2 and xmlsec libraries, and `lxml` and `xmlsec` must be built against the same libxml2:

```bash
pip install "radiate[server,saml]"
```

The standard Docker image and the Home Assistant App leave it out. To build an image with it, pass the extras as a build argument:

```bash
docker build --build-arg RADIATE_EXTRAS=server,saml -t radiate .
```

This build hasn't been tried on every architecture yet. If `pip` has to compile `xmlsec`, add `libxmlsec1-dev pkg-config build-essential` with `apt-get` first. If the server starts with a SAML section but without the extra, it stops with a message saying so.

### In the Home Assistant App

The App is reached only through ingress, which Home Assistant already signs in, and it doesn't publish a port. Leave login off there.

## Raspberry Pi

Radiate has not been tested on a Raspberry Pi yet. The expected route is Docker on 64-bit Raspberry Pi OS:

1. Install 64-bit Raspberry Pi OS (Bookworm or later) on a Pi 4 or Pi 5.
2. Install Docker Engine following Docker's instructions for Debian.
3. Clone the repository on the Pi and follow [Standalone Docker](#standalone-docker). The `python:3.13-slim` base image is multi-architecture, so the same `docker build` produces an arm64 image.

What to expect, based on the code rather than on testing:

- The core is pure Python with no numpy, and the server's dependencies (aiohttp, aiomqtt, PyYAML) publish arm64 wheels, so the build needs no compiler.
- Radiate saves its state about every minute. With Elastic export on, it also writes the export queue to SQLite every minute. If you are worried about SD card wear, put the data volume on an SSD.
- 32-bit Raspberry Pi OS has not been tried.

You can also run from source on the Pi with uv, as in [From source](#from-source-with-uv). If you try either route, open an issue saying what worked and what didn't.

## Home Assistant App

The App runs the Radiate server in a container managed by the Home Assistant Supervisor, so the control loop keeps running while Home Assistant itself restarts or updates. It needs Home Assistant OS or a Supervised install on `amd64` or `aarch64`.

### Install the App

1. In Home Assistant, go to **Settings** > **Apps**, open the app store, and select **Repositories** from the top-right menu.
2. Add `https://github.com/jamesagarside/radiate`. The repository's `repository.yaml` and `app/radiate/` folder define the App.
3. Install **Radiate**. The Supervisor builds the image on your machine from `app/radiate/Dockerfile`, which installs the Radiate release that matches the App's version from GitHub. This takes a few minutes. When a new release comes out, Home Assistant offers it as an App update.
4. Start the App and open **Radiate** in the sidebar. It starts in demo mode.

### Options

| Option | Default | Meaning |
|---|---|---|
| **Demo mode** (`demo`) | on | Run the simulated reference house |
| **Config file** (`config_file`) | `radiate.yaml` | House configuration in the App's config folder, used when demo mode is off |
| **API token** (`token`) | empty | Required by clients outside Home Assistant. The sidebar panel and the discovered integration don't need you to enter it |
| **Elastic URL** (`elastic_url`) | empty | Turns on [Elastic export](#elastic-export) |
| **Elastic API key** (`elastic_api_key`) | empty | API key for the export |
| **OpenTelemetry endpoint** (`otlp_endpoint`) | empty | Turns on the [OpenTelemetry export](#opentelemetry-export). A house file's `export.otlp` section wins over it |
| **OpenTelemetry API key** (`otlp_api_key`) | empty | Sent as `Authorization: ApiKey <key>` |

### Run your own house in the App

1. Install the Mosquitto broker App and point Zigbee2MQTT at it.
2. Put your configuration file in the App's config folder, `/addon_configs/<slug>_radiate/` on the host, for example with the Samba share or the File editor. Use the broker details the App passes in:

   ```yaml
   mqtt:
     host: ${RADIATE_MQTT_HOST}
     port: ${RADIATE_MQTT_PORT}
     username: ${RADIATE_MQTT_USERNAME}
     password: ${RADIATE_MQTT_PASSWORD}
   ```

3. Turn off **Demo mode**, set **Config file** if your file has another name, and restart the App.
4. Read the App's **Log** tab. It shows configuration notes and, in dry run, each write Radiate would have made.

The App keeps state in its `/data` folder, which Home Assistant includes in its backups.

### Ingress

The sidebar panel reaches Radiate through Home Assistant ingress, which signs the user in. The server trusts requests from the Supervisor's ingress address (`172.30.32.2`, set as `RADIATE_INGRESS_IP` in the App image) only when they carry the ingress header, so the token is not needed in the panel. The App does not publish port 8099 on the host.

### Discovery

Each time it starts, the App waits until its server is listening, then announces itself to the Supervisor with its host name, port and token. If the [HACS integration](#hacs-integration) is installed, Home Assistant offers to add Radiate with those details.

## HACS integration

The Home Assistant integration lives in its own repository, [radiate-ha](https://github.com/jamesagarside/radiate-ha), which lists its entities and services. It's a thin client of the server's API: it adds entities and services to Home Assistant but contains no control logic, so heating carries on if Home Assistant stops. It needs Home Assistant 2026.11 or later and [HACS](https://hacs.xyz/).

1. In HACS, open the top-right menu, select **Custom repositories**, add `https://github.com/jamesagarside/radiate-ha` with the type **Integration**, then download **Radiate**.
2. Restart Home Assistant.
3. Add the integration:
   - With the App: accept the discovered **Radiate** under **Settings** > **Devices & services**.
   - With a standalone server: go to **Settings** > **Devices & services** > **Add integration** > **Radiate**, and enter the server URL, for example `http://192.0.2.20:8099`, plus the token if you set one.

If you added the old `https://github.com/jamesagarside/radiate` custom repository, remove it in HACS and add `radiate-ha` instead. The integration's domain hasn't changed, so its entities and settings carry over.

Home Assistant presence can drive [away](configuration.md#away): link each Radiate person to a `person` entity, either as **Home Assistant person** on the People step of the household setup in Radiate's web UI, or in the integration's options (**Settings** > **Devices & services** > **Radiate** > **Configure**). A link in the options takes priority. The integration tells the server which `person` entities exist when it starts and every 15 minutes, so the household setup can list them. It reports each linked person's state when it changes, and again every 15 minutes so the server knows Home Assistant is still reporting. `home` counts as home and any other state, such as `not_home` or a zone name, counts as not home. `unknown` and `unavailable` aren't reported. The server decides when not home counts as away, after the presence delay, and treats presence that stops arriving as unknown after `household.away.presence_stale_after_min`. A link changed in the household setup takes effect within 15 minutes, when the integration next checks the server's people.

## Home Assistant dashboard

Radiate builds a Home Assistant dashboard from your house file. It shows every room's sensors and valve from Zigbee2MQTT, plus the entities and services of the [HACS integration](#hacs-integration).

There are two ways to get it:

- In Radiate's web UI, go to **Settings** > **Home Assistant**. Choose how much history the Rooms view shows, then select **Copy dashboard** or **Download as a file**. This works in the App, where there's no command line. The section also says whether the Radiate integration is reporting to Radiate.
- From the command line:

  ```bash
  radiate dashboard radiate.yaml -o heating-dashboard.yaml
  ```

  This reads the house file and nothing else, so it leaves out what only a running Radiate knows: the oil tank's level, days left and last refill, and burner and hot-water figures that need burner metering. If you have a tank sensor, use Settings.

If Radiate isn't running yet and you only have Zigbee2MQTT, turn off **Use the Radiate integration** in Settings, or add `--no-radiate`. The dashboard then leaves out everything from the integration, and you set room temperatures on the valves directly.

To add it to Home Assistant:

1. Go to **Settings** > **Dashboards** > **Add dashboard** > **New dashboard from scratch**, and name it, for example "Heating".
2. Open it, select the pencil icon, then the three-dot menu > **Raw configuration editor**.
3. Replace the contents with the generated YAML and save.

Generate it again after you add rooms or rename devices, rather than editing it by hand.

The dashboard has three views.

**Overview** is the house at a glance:

- **Heating**: the current heating mode, with **Auto**, **Frost** and **Off** buttons to change it in one tap. **Off** asks you to confirm. Below it, **Eco** and **Comfort** buttons, the boiler state, the number of alerts and the outdoor temperature Radiate uses.
- **Hot water**: whether the store and a boost are on, above **Boost hot water for 1 hour**, which runs the store for 60 minutes outside its windows.
- **Rooms**: a tile for every room with its temperature, whether it's heating, and its target with minus and plus. Changing the target holds it until the room's next scheduled change. A room Radiate doesn't control shows its temperature only.
- **People**: whether Radiate counts each person in the household as away. Only shown with a household.

**Rooms** shows each room in detail:

- A **House** section with recent room temperatures and humidity, and the outside temperature when `house.outdoor_sensor` is set.
- A **Boiler** section: the boiler state now and a timeline of it over the live window, so you can see when the boiler fired, the number of alerts, and burner hours and starts today. With a nozzle rating (`boiler.nozzle_lph`), oil used and heat delivered today too.
- An **Oil tank** section, once Home Assistant has sent Radiate a tank level: the level and its history, the days left, what the boiler and each appliance use a day, the last refill, and costs if there's an oil price. Without a level, it's called **Oil** and has only the costs, and the tiles and switch of each appliance on the tank. If Radiate can't tell what entity IDs Home Assistant made from an appliance's name, such as one in Cyrillic, it leaves the appliance out and a note says so.
- One section per room: humidity and dew point beside the room name, the temperature with a trend line, Radiate's heating control with its target temperature, **Back to schedule** to end a hold, the opening limit Radiate set for the valve, and the valve's activity (its reading against its target, with the time it was calling for heat shaded). A room with an open fire has a **Fire lit** switch. If Radiate thinks the room's valve is stuck, a **Valve may be stuck** tile appears. A room with an open fire or range cooker says so under its name. An internal-sensor room shows the valve's own reading. A bypass radiator has no heating control.
- A **Batteries** section listing every sensor and valve.

The live window is 24 hours. Choose 3, 7 or 14 days in Settings, or set `--hours` from 1 to 336 (14 days), for example `--hours 72`. History older than Home Assistant's recorder keeps (`purge_keep_days`) doesn't show.

**Analysis** looks back over a period you choose. The date picker at the top (day, week, month or a custom range, with arrows to step back) drives every card on the view:

- **Rooms compared**: each room's average temperature and peak humidity on one chart.
- **Boiler**: burner hours and starts over the period, oil used with a nozzle rating, and a chart of burner hours by day.
- **Oil tank**: the tank's level by day, once Radiate has had one.
- Per room: the lowest, average and highest temperature, a chart of all three, and the peak and average humidity.

These cards read Home Assistant's long-term statistics, which it keeps after the recorder purges detailed history, so they work for periods longer than 14 days. A sensor has statistics from about an hour after it first reports.

Without the integration, there's no **Heating**, **Hot water**, **People** or **Boiler** section, and each room shows the valve's own climate entity in place of Radiate's heating control and opening limit.

It uses built-in cards only, so it needs no HACS cards. Entity IDs follow Zigbee2MQTT's discovery naming (`sensor.<device>_temperature`, `climate.<device>`). A device that isn't paired yet shows as unavailable until it joins. Unset `${NAME}` variables in the house file are fine with `radiate dashboard`, because the dashboard doesn't use secrets.

The integration's entity IDs come from the device name and the entity name. House entities start with `radiate_`, for example `sensor.radiate_boiler_state`, and a person's away sensor is `binary_sensor.radiate_<name>_away`. Room entities start with the room name from the house file, for example `climate.dining_room` and `sensor.dining_room_opening_limit`. Home Assistant fixes an ID when the entity first appears, so two cases break the match:

- You renamed a room after adding the integration. Rename the entity IDs to match in Home Assistant, or generate the dashboard with the old name.
- A Zigbee2MQTT device has the same name as a room, so both want the same ID and one gets `_2` added. Give the device its own name, such as `trv_lounge`.

## Elastic export

Radiate can send metrics and decisions to Elasticsearch. It is off unless `RADIATE_ELASTIC_URL` is set (in the App, the **Elastic URL** option).

| Variable | Meaning |
|---|---|
| `RADIATE_ELASTIC_URL` | Elasticsearch endpoint, for example `https://my-deployment.es.europe-west2.gcp.elastic-cloud.com` |
| `RADIATE_ELASTIC_API_KEY` | API key, sent as `Authorization: ApiKey <key>` |

The API key needs the `create_doc` and `auto_configure` index privileges on `metrics-radiate.*` and `logs-radiate.*`.

Each tick, Radiate queues one document per room (`metrics-radiate.room-default`), one for the boiler (`metrics-radiate.boiler-default`), and any boiler, disturbance or safe mode decisions (`logs-radiate.decision-default`). It ships them with the Bulk API in batches of up to 500 every 10 seconds, backing off to 10 minutes while Elasticsearch is unreachable. With `--config`, the queue lives in the state database and keeps up to 7 days through outages and restarts. In demo mode it is held in memory.

The room and boiler streams are designed as time series data streams. Install the index templates once, before the first export, with a key that can manage index templates:

```bash
.venv/bin/python -c "import json; from radiate.export.elastic import index_templates; print(json.dumps(index_templates()))" > radiate-templates.json
for name in radiate-room radiate-boiler radiate-decision; do
  jq ".\"$name\"" radiate-templates.json | curl -sS -X PUT "$RADIATE_ELASTIC_URL/_index_template/$name" \
    -H "Authorization: ApiKey $ADMIN_API_KEY" -H "Content-Type: application/json" -d @-
done
```

`ADMIN_API_KEY` is a key with the `manage_index_templates` cluster privilege.

## OpenTelemetry export

Radiate can send every raw data reading once a minute, and every decision and alert, to an OpenTelemetry collector over OTLP/HTTP. Any OTLP/HTTP receiver works: an OpenTelemetry Collector, Elastic's managed OTLP endpoint, or another backend. It is off unless the house file has an `export.otlp` section, or `RADIATE_OTLP_ENDPOINT` is set (in the App, the **OpenTelemetry endpoint** option).

```yaml
export:
  otlp:
    endpoint: https://my-project.ingest.eu-west-1.aws.elastic.cloud:443
    api_key: ${RADIATE_OTLP_API_KEY}
```

- `endpoint` is the base URL. Radiate posts to `<endpoint>/v1/metrics` and `<endpoint>/v1/logs`, as `OTEL_EXPORTER_OTLP_ENDPOINT` does. For a local collector that is usually `http://192.0.2.10:4318`.
- The API key goes in `api_key`, or in a file named by `api_key_file`, or in `RADIATE_OTLP_API_KEY`, in that order. It is sent as `Authorization: ApiKey <key>`, which is what Elastic's managed OTLP endpoint expects. For another scheme, leave the key out and set `headers: {Authorization: "Bearer ..."}`. The key is never logged or returned by the API; an error message from the collector that repeats it has it replaced with `[redacted]`.
- `protocol` is `http/protobuf` (the default, which every OTLP/HTTP receiver accepts) or `http/json`. gRPC is not supported.
- `interval_s` (60), `timeout_s` (30), `compression` (`none` or `gzip`), `signals` (`[metrics, logs]`) and `enabled` (true) do what they say. `dataset` (`radiate`) is sent as the `data_stream.dataset` resource attribute, which Elastic uses to route data to `metrics-radiate.otel-default` and `logs-radiate.otel-default`; set it to an empty string to leave it out.

With Elastic, create the key under **Add data** for the managed OTLP endpoint, or with the API keys page and the `event:write` privilege on the `apm` application. Copy its encoded value. Pasting the whole header value, `ApiKey ...`, also works.

The export never holds up the control loop. Each tick only adds a record to a queue in the state database (7 days of readings and 20,000 log records; in memory in demo mode). A separate task sends a batch every interval, and a backlog in quick succession after an outage. While the collector can't be reached, or answers 429, 502, 503 or 504, Radiate keeps the data and backs off, doubling up to 10 minutes and honouring `Retry-After`. An authentication error (401, 403) or a wrong endpoint (404) is also kept, so fixing the key delivers the backlog. A 400 drops that batch, and a 413 halves the batch size. When a queue is full, the oldest records go first. The Raw data view's **OpenTelemetry export** plate, and `GET /api/v1/export`, show when it last sent, what is queued, how much was dropped or rejected, and the last error. The log has one warning per distinct error.

Metrics are named in the `radiate.*` namespace, as there are no OpenTelemetry semantic conventions for room heating: readings as gauges every minute, the day's running totals as cumulative sums, and each closed day's summary and savings as gauges. Log records carry an event name such as `radiate.decision` or `radiate.alert`, in the log record's event name field. The security log's events go too, as `radiate.security.*`, with the username and client address, unless `export.otlp.security` is `false`. Each closed day's figures are timed at the day's last second; `export.otlp.daily_timestamp: day_close` times them when Radiate closed the day instead, and `daily_metrics: false` leaves them out. The resource carries `service.name` (`radiate`), `service.version`, `service.instance.id` and `radiate.house.id` (both the random house ID), and `radiate.schema.version`. The [telemetry schema](telemetry.md) lists every metric, event and attribute, and how the schema changes between versions.

To try it without a backend, run an OpenTelemetry Collector with the `debug` exporter and point `RADIATE_OTLP_ENDPOINT` at its port 4318.

## Data, backups and upgrades

### What Radiate stores

`<data_dir>/radiate.db` is a SQLite database in WAL mode, so you also see `radiate.db-wal` and `radiate.db-shm` next to it. It holds:

- Learned room models, arrival lags, lockshield caps, disturbance hold-offs, stuck and leaking valve verdicts, the short-cycle adaptation, the day's accounting and the boiler guard. A restart in the middle of a burn still honours minimum burn.
- Where each room's learning came from (its provenance), and the learning notes of the last 14 days.
- The house ID used by Elastic and the Home Assistant integration.
- The heating mode, the demand mode setting, setpoint overrides, and away state: who is away until when, and the presence Home Assistant last reported.
- The Elastic export queue, and the OpenTelemetry export's queues (`otlp_metrics_queue`, `otlp_logs_queue`).
- With [user login](#user-login) on: the people who can sign in (`users`, with scrypt password hashes) and their sessions (`sessions`, holding only a hash of each session ID).
- The [security log](#security-log) (`audit_log`): usernames and client addresses with what they did, for `auth.audit_days`.

Beside it, `<data_dir>/audit.key` is the key the security log hashes unknown usernames with. Keep it with the database: without it, names hashed before no longer match new ones, and Radiate makes a new key at its next start.
- The closed day summaries savings are worked out from (`daily_history`), one per day for 730 days, a few kilobytes each.
- The tick history: each tick's snapshot and decisions for the last `house.history_days` days (14 by default), about 1 MB a day for a 9-room house. See [configuration](configuration.md#tick-history-and-replay).
- The raw data index (`data_series`, `data_hour`): each series by the hour, about 0.4 MB a day for a 9-room house, pruned with the tick history. It is rebuilt from the tick history in the background if it is missing or from an older version, so it is safe to leave out of a backup.

`<data_dir>/household.yaml` holds the household set up in the web UI, if any. It replaces the house file's `household` section, so pass the same data directory to `radiate check-config` and `radiate schedules` with `--data-dir` to see what the server uses. See [set up in the web UI](configuration.md#set-up-in-the-web-ui).

`<data_dir>/settings.yaml` holds the settings changed in the web UI's Settings view, if any. Each value in it replaces the house file's for that key; the house file itself is never written, so it can stay read-only (a Kubernetes ConfigMap, or the file the Home Assistant App manages). The server, `radiate check-config`, `radiate schedules` and `radiate shelly` all apply it, given the same data directory, and `check-config` lists the keys it sets. If the saved settings would make the house invalid (a room was removed from the house file since, say), the server logs why, starts with the house file's values and the Settings view shows the problem. Delete the file, or choose "Use the house file for every setting", to go back to the house file. `house.data_dir` is the one key it can't set, as the file lives there. `--dry-run` still forces dry run whatever the file says. Back up both files with the database.

Radiate saves engine state about every minute, and when it stops on Ctrl+C or SIGTERM, the signal Docker, Kubernetes and systemd send. It closes any open web UI connections and normally stops within a second or two. Docker's default of 10 seconds is enough. The manual fire switch is not saved.

If the database is lost or unreadable, Radiate starts from its priors and learns again. It also gets a new house ID, so Elastic sees a new house.

### Backups

- Back up your configuration file and the data folder. The backup includes the tick history, so you can replay those days elsewhere, and any household set up in the web UI. With login on it also holds password hashes, and the security log holds usernames and client addresses, so keep backups somewhere only you can read.
- For a consistent copy while the server runs, use `sqlite3 radiate.db ".backup radiate-backup.db"`. Otherwise stop the server and copy all three files.
- Home Assistant backups include the App's `/data` and config folders.

### Replay and bootstrap

`radiate replay` runs the recorded ticks through the current code and configuration, and lists the ticks where the result differs from what Radiate decided at the time. Use it to see what Radiate would have done during a dry run, or to check a change before you use it. It reads `radiate.db` and changes nothing, so you can run it while the server runs.

```bash
radiate replay --config radiate.yaml
radiate replay --config radiate.yaml --from 2026-11-18T06:00 --to 2026-11-18T09:00
```

| Option | Default | Meaning |
|---|---|---|
| `--from`, `--to` | the whole history | ISO date or time. Without a time zone, the house time zone applies |
| `--state` | `saved` | `saved` starts from the engine state Radiate had, and takes it again at each restart. `fresh` starts from priors at `--from`, as a new install would |
| `--limit N` | 50 | Differences to list; 0 lists all of them. The count always covers every tick |
| `--json` | off | Print the report as JSON, for scripts |
| `--data-dir DIR` | `house.data_dir` | Where `radiate.db` is |

The report lists each differing tick with its changes (`recorded -> replayed`), then compares relay starts, burns, relay hours and alerts for the recorded and replayed decisions, and gives the room-hours spent below setpoint by more than the comfort limit.

With the same code and configuration, a saved-state replay gives no differences. If the start entry of the period has been deleted by the retention, the replay begins from the nearest engine state copy instead, and differences in the first few minutes can come from that.

Replay is open loop: the recorded temperatures are what happened under the recorded decisions. A replay with another configuration shows what Radiate would have decided. It can't show how warm the rooms would have been.

If Radiate starts with no saved engine state, or with one from a format it can't read, it replays the history first to learn its room models again. This adds a few seconds to the start. To relearn the room models from the history on purpose, stop the server and run:

```bash
radiate bootstrap --config radiate.yaml
```

The command replaces each room's model, arrival lags and lockshield cap with the ones learned from the history, and keeps the boiler guard and every timer as saved. It refuses to run if Radiate saved its state in the last 15 minutes, because a running server would overwrite the result. Add `--force` to run it anyway.

Recorded dry-run ticks teach nothing unless the Shelly showed the burner firing (spec 4.1, `heat_unknown`), so a bootstrap after a dry run without metering learns from the live days only.

Models learned in a dry run without metering, or saved by a version before Radiate recorded how each model was learned, are reset on their own once the Shelly shows the burner or you set `house.dry_run: false`, whichever comes first (spec 4.3, ADR-0007). To put room models back to their priors for any other reason without stopping the server, post to the learning reset. It writes no device:

```bash
curl -X POST -H "Authorization: Bearer $RADIATE_TOKEN" -H "Content-Type: application/json" \
  -d '{}' http://localhost:8099/api/v1/learning/reset
curl -X POST -H "Authorization: Bearer $RADIATE_TOKEN" -H "Content-Type: application/json" \
  -d '{"rooms": ["bedroom_1", "dining_room"]}' http://localhost:8099/api/v1/learning/reset
```

A replay across a reset differs from then on, because the reset is not a recorded tick.

### Upgrades

- From source: `git pull`, then run the `uv pip install` command again.
- Docker: pull the new image (or `git pull` and `docker build -t radiate .`), then remove and recreate the container with the same volume.
- Home Assistant App: Home Assistant offers each new release as an App update. The App installs the release that matches its version, so **Rebuild** on the App page builds the same release again and doesn't pick up changes from `main`.
- HACS integration: update it in HACS and restart Home Assistant.

Learned state survives an upgrade ([ADR-0007](adr/0007-learned-state-across-upgrades.md)). Saved engine state carries a format version, and a new release brings an older save forward rather than starting again. A release that knows some learning is wrong, such as models learned in a dry run without burner metering, resets only the rooms concerned. Each change is logged and shown for 14 days in the web UI's Learning notice and in `learning_notes` in `GET /api/v1/state`.

Going back to an older release: it does not read state saved by a newer one. It keeps that state untouched in the database under `engine.v<N>`, starts from priors or the tick history, and says so. To return to the newer release with its state, restore the database from a backup taken before the downgrade.

## Shelly watchdog

The watchdog is a script that runs on the Shelly relay. If Radiate's heartbeat is more than 10 minutes old, it takes over: heating follows fallback windows that Radiate derives from your room schedules, the store follows its windows, and the script keeps its own minimum burn (8 minutes) and minimum off (10 minutes). The heating relay also switches itself off 120 minutes after it was last asserted, so it can never latch on. Install the watchdog before you set `dry_run: false`.

The script assumes switch 0 is heating and switch 1 is the store. It works on Shelly Gen3 and Gen4 devices.

### Install with the CLI

From any machine with Radiate installed that can reach the Shelly:

```bash
radiate shelly install-watchdog --config radiate.yaml --yes
radiate shelly status --config radiate.yaml
```

`install-watchdog` writes, enables and starts the script even in dry run, because you asked for it with `--yes`. `status` prints both relay states and whether the script is installed, current, enabled and running; it exits non-zero if anything is missing. In Docker, run the same commands with `docker run --rm` as in step 4 of [Run your own house in Docker](#run-your-own-house-in-docker).

When the live server starts, it checks the watchdog and logs a warning if it is missing or out of date. After upgrading Radiate, run `status` again and reinstall if `current=False`.

### Install by hand

If you can't run the CLI, for example with the Home Assistant App:

1. Open the Shelly's web UI and go to **Scripts**.
2. Add a script named `radiate-watchdog` and paste the contents of [`shelly/radiate-watchdog.js`](../shelly/radiate-watchdog.js).
3. Turn on **Run on startup** and start the script.

Use the name `radiate-watchdog` so `radiate shelly status` and the server's start-up check can find it.

## Online demo

The online demo runs Radiate's simulated house entirely in your browser: [jamesagarside.github.io/radiate](https://jamesagarside.github.io/radiate/). It uses the real engine and simulator, compiled to WebAssembly with [Pyodide](https://pyodide.org/), so no server is involved and nothing you do leaves your browser. It never controls a real boiler.

On the first visit your browser downloads about 5 MB of Python from jsDelivr, then simulates 36 hours of the house so the models have learned something and the burn timeline has history. After that, the house runs at 60 times real time. You can change the speed (1x, 60x or 300x), switch the heating mode, boost hot water and light the lounge fire. The simulation pauses while the tab is hidden.

### How it is built and published

`scripts/build_demo.py` (standard library only) writes a static site to `dist/demo/`: the same built web UI as the server (from `src/radiate/web`), a Web Worker that loads Pyodide, and a zip of the Python modules the worker imports. The page sets `data-transport="demo"`, so the UI talks to the worker instead of the HTTP API. Request validation lives in `src/radiate/server/bridge.py`, which the server also uses, so the demo and the server accept the same requests.

The `Pages` workflow (`.github/workflows/pages.yml`) builds and deploys the site on every push to `main`, or when you run it by hand from the **Actions** tab. The repository's **Settings** > **Pages** > **Source** must be set to **GitHub Actions**.

To try a build locally, serve it over HTTP (a Web Worker can't load from `file://`):

```bash
python scripts/build_demo.py
python -m http.server -d dist
```

Then open `http://localhost:8000/demo/`. The browser console shows load timings in `window.radiateDemoTimings`.

To update Python, change `PYODIDE_VERSION` in `web/public/demo-worker.js`, then rebuild the web UI, to an exact Pyodide release that is at least two weeks old. A test checks the version format.

## Change the web UI

The web UI is a [Vite](https://vite.dev/) project in `web/`: plain JavaScript modules in `web/src`, the pages in `web/index.html` and `web/login.html`, and the demo worker in `web/public`. It uses [Web Awesome](https://webawesome.com/) 3 components and its "awesome" theme. `npm run build` writes the result to `src/radiate/web`, which is committed, so nothing else in Radiate needs Node.

You need Node 20 or later.

```bash
cd web
npm ci
npm run build
```

Commit the rebuilt `src/radiate/web` with your change to `web/`. The `Web UI build is current` CI job rebuilds it and fails if the committed copy differs.

To work on the UI with live reloading, run a Radiate server on port 8099 and the Vite dev server beside it. The dev server sends `/api` to port 8099:

```bash
.venv/bin/radiate serve --demo --speed 60 &
cd web && npm run dev
```

Set `RADIATE_API` to point the dev server at another Radiate, for example `RADIATE_API=http://127.0.0.1:8170 npm run dev`. Add `?fixture=<name>` to the dev server's address to see states the demo can't produce: `relay-lost`, `safe-mode`, `dry-run`, `quiet`, `frost`, `not-linked`, `viewer`, `offline` and `worst` (fifteen rooms, long names, missing readings). They're in `web/src/dev-fixtures.js` and never reach the build.

Everything the page loads is served with it. The Quicksand font comes from Fontsource (SIL Open Font License 1.1) and the icons are Font Awesome Free (icons CC BY 4.0), copied at build time into `src/radiate/web/icons`, only those the UI names. The UI never loads anything from the internet; only the online demo's worker loads Pyodide from jsDelivr.

