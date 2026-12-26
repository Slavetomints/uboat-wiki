---
title: "Survivor"
data_id: "survivor"
group: "Your boat"
names: ["depth charges"]
---
{% assign n = page.data_id | find_row: "achievements" %}{% assign n = n.needs %}{{ n.goal }} depth charges have to go off within {{ n.within | num }} m of you in one encounter. Then get away from every enemy group.

## Good to know

- The count goes back to 0 as soon as no enemies are near.
- They don't have to be close enough to hurt you. [Diving deep](/how-it-works/diving-deep/) shows what they reach.
