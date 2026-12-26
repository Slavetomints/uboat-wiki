---
title: "Landing a team"
data_id: "landing-a-team"
order: 6
names: ["mission"]
---
{% assign a = page.data_id | find_row: "assignments" %}Bring a demolition squad to the coast, wait for them and take them back on board.

## Timing

- They need {{ a.back_minutes }} minutes on land before the explosion.
- Once they are back on the coast you have {{ a.pick_up_hours }} hours to pick them up.

## Where it comes from

Only campaign objectives give it: {{ "land-team-near-gazala" | ref: "objectives" }} and {{ "mediterranean-operations" | ref: "objectives" }}.
