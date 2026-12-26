---
title: "Landing a team"
data_id: "landing-a-team"
order: 6
names: ["mission"]
---
{% assign g = site.data.walk.data.asg %}{% assign a = page.data_id | find_row: "assignments" %}{% assign rules = site.data.rules.data %}
**Landing a team** is an assignment in <i>UBOAT</i> in which the boat brings a demolition squad to an enemy coast, waits for it and takes it back on board. It is never given out at random. It is part of the campaign objectives {{ "land-team-near-gazala" | ref: "objectives" }} and {{ "mediterranean-operations" | ref: "objectives" }}.

## Course

The squad comes on board in port and has to be brought to the coast unharmed. After the landing it needs {{ a.back_minutes }} minutes on land until the explosion, and then returns to the coast. From the moment it is seen there, the boat has {{ a.pick_up_hours }} hours to pick it up. The assignment is complete once the boat has left the area with the squad on board.
