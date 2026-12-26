---
title: "Fresh Air..."
data_id: "fresh-air"
group: "Your boat"
names: ["sea floor", "bottom"]
---
{% assign n = page.data_id | find_row: "achievements" %}{% assign n = n.needs %}The boat has to hit the sea floor with its deck deeper than {{ n.depth }} m while the displacement shown is {{ n.displacement }} or less. Afterwards it has to get back to the surface.

## Conditions

The place has to be a little deeper than {{ n.depth }} m, but not deeper than the boat can take. A boat sinks to the bottom when it takes in more water than its tanks can make up for. To rise again it has to pump the water out and blow its tanks.

The depth each boat can take is on [Diving deep](/how-it-works/diving-deep/).
