# Radiate documentation

Start with the [project README](../README.md) for what Radiate is and how to try it. To contribute, see [CONTRIBUTING.md](../CONTRIBUTING.md).

## Using Radiate

- [Deployment](deployment.md): every way to run Radiate, from source, Docker, Raspberry Pi, the Home Assistant App and the HACS integration, plus Elastic export, backups and the Shelly watchdog.
- [Configuration](configuration.md): the YAML file that describes your house, and how to bring Radiate in gradually.
- [Telemetry schema](telemetry.md): every metric and log record the OpenTelemetry export sends, with units, attributes and how the schema is versioned.
- [Implementation status](implementation-status.md): which parts of the specification are built.

## Design and behaviour

- [Specification](spec.md): the house model, balancing, boiler logic, failure modes, API and metrics.
- [Glossary](GLOSSARY.md): the shared domain language, with symbols, units and code identifiers.
- [Simulation findings](simulation.md): how Radiate compares with plain smart TRVs on the simulated reference house.

## Standards

- [Engineering standards](standards/engineering.md): architecture, pure core, drivers, time, safety, testing, licensing and commits.
- [Design standards](standards/design.md): web UI tokens, motion, accessibility, copy and states.

## Decisions

- [ADR-0001](adr/0001-standalone-vs-vtherm-companion.md): Radiate is a standalone house controller, not a Versatile Thermostat companion.
- [ADR-0002](adr/0002-deployment-topology.md): one engine packaged three ways, and the cloud never sits in the control loop.
- [ADR-0003](adr/0003-separate-home-assistant-integration.md): the Home Assistant integration lives in its own Apache-2.0 repository, radiate-ha.
- [ADR-0004](adr/0004-efficiency-by-room-use.md) (proposed): in `eco`, how a room is used right now decides its part in demand, and savings are measured against one stated baseline with comfort beside them.
- [ADR-0005](adr/0005-fail-warm-presence.md) (proposed): fail warm, so uncertain presence counts as home and presence alone never holds the house at frost.
- [ADR-0006](adr/0006-user-login.md) (proposed): user login with local passwords, OIDC and optional SAML, server-side sessions, admin, household and read-only roles, alongside the unchanged API token and ingress.
- [ADR-0007](adr/0007-learned-state-across-upgrades.md) (proposed): learned state survives upgrades through tested migrations and provenance, and a release resets only the learning it can name as wrong.
- [ADR-0008](adr/0008-security-audit-log.md) (proposed): a security audit log in `radiate.db`, the process log and the export, which names who and from where, the one exception to "no personal data", and never holds a secret.
- [ADR-0009](adr/0009-home-assistant-sign-in-ticket.md) (proposed): sign in from Home Assistant's panel with a 60-second, single-use ticket from radiate-ha, exchanged for a normal Radiate session; Home Assistant admins become admins, everyone else household.
- [ADR-0010](adr/0010-valve-auto-only-on-schedule.md) (proposed): a valve runs in `auto` only while its own schedule agrees with Radiate's setpoint, and otherwise holds that setpoint in `heat`.
- [ADR-0011](adr/0011-no-self-heated-rule.md) (proposed): no "self-heated" rule for a kitchen with a range cooker, and turning the range cooker off changes the oil figures only.
- [ADR template](adr/template.md): copy it for a new decision.

## Proposals

- [Household setup](proposals/household-setup.md): build heating schedules from how people live (routines, room use levels and away) instead of writing them by hand.

## Plans

- [Efficiency by room use, first cut](plans/efficiency-mvp.md): seven slices, with file ownership, interfaces, tests and acceptance checks.

## Research

- [Prior art and gap analysis](research/prior-art.md): open-source and commercial products, and what none of them do.
- [Feature coverage matrix](research/coverage-matrix.md): every feature found and Radiate's stance on each.
- [Versatile Thermostat analysis](research/vtherm.md): source-level study of the MIT-licensed integration.
- [Better Thermostat analysis](research/better-thermostat.md): behavioural study of the AGPL-licensed integration.
- [Commercial products](research/commercial.md): tado, Danfoss, Homematic IP and others, from public material.
- [Provenance](research/provenance.md): pinned source revisions, licence consequences and patents to clear.
- [Reverse-engineering and clean-room policy](research/reverse-engineering-policy.md): what research is allowed and how findings become code.
- [Control efficiency](research/control-efficiency.md): what saves oil on an on/off oil combi, with ranked changes and their evidence.
- [Room usage and savings](research/usage-and-savings.md): inferring how rooms are used, and measuring and showing savings honestly.
