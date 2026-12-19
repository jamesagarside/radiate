# ADR-0011: No "self-heated" rule for a room with a range cooker

- **Status:** Proposed (built, pending the owner's review)
- **Date:** 2026-12-19
- **Deciders:** owner (pending)
- **Evidence:** simulator runs described below; [spec 4.6](../spec.md#46-learning-gates-and-exclusions), [spec 5.6.2](../spec.md#562-oil-appliances-and-costs)

## Context

Spec 4.6 planned a rule that was never built: if a kitchen with a range cooker hadn't called for heat for 14 days, the UI would mark it "self-heated" and its lockshield cap would drop to `o_floor`, the smallest opening.

Radiate now knows when a range cooker is on the tank and when its owner has turned it off. That raised two questions: whether to build the rule, and whether turning the range cooker off should change what Radiate has learned about the kitchen.

## Options

### A. Build the rule

- **Pros:** the spec already describes it.
- **Cons:** the cap applies only while the kitchen isn't calling for heat, when it changes nothing for the kitchen. Once the range cooker is off, the kitchen needs its radiator and the cap holds it back.

### B. Drop the rule, and reset the kitchen's learned steady heat at the switch

- **Pros:** the model is told about a change it would otherwise have to discover.
- **Cons:** it changes what a valve is told to do because someone pressed a button in an app, perhaps by mistake. It made no difference in simulation.

### C. Drop the rule, and leave the room model alone

- **Pros:** simplest. The switch changes oil figures only.
- **Cons:** after the range cooker comes back on, the learned steady heat takes days to recover.

## Decision

C. The room model notices the change by itself within about a day, and telling it sooner didn't make the kitchen any warmer.

In the simulator (4 °C outside, the range cooker giving 600 or 1200 W, 3 seeds each, 7 days after 14 days of learning):

| Range cooker turned off on day 14 | Warm periods more than 0.5 K too cold | Shortfall (K·h) |
|---|---|---|
| Model left alone (C) | 33 % | 18.2 |
| Steady heat reset (B) | 33 % | 18.5 |
| Range cooker stays on | 0 % | 0 |

The kitchen is cold in the first two hours of a warm period, whatever the model knows. A kitchen that never had a range cooker, with the same radiator, does the same. Its radiator is small for the room (900 W for 40 W/K of heat loss, where the other rooms have about twice as much for theirs), and optimum start begins at most 3 hours ahead. With a 1600 W radiator, or a 5 hour limit, the kitchen was on time.

When the range cooker came back on (2 seeds each), the kitchen was too cold for 1 % of the time or less with either option. The learned steady heat was still well out 6 days later in at least 2 of 4 runs.

## Consequences

- Spec 4.6 no longer has the rule. Turning a range cooker off changes the oil figures, the alerts and days of oil left, and nothing that Radiate tells the boiler or a valve.
- `heat_source: continuous` stays a fixed setting. It still means that cooking spikes pause learning, and that the kitchen isn't judged for heat loss, while the range cooker is off.
- A kitchen with a small radiator will be late to warm up once its range cooker is off. A longer optimum start is a separate decision, as it changes when the boiler fires.

## Revisit if

- The real kitchen does worse than the simulated one after its range cooker is turned off.
- The learned steady heat is used for something where days of error matter.
