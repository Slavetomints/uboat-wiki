---
title: "Survivor"
data_id: "survivor"
group: "Your boat"
names: ["depth charges"]
---
{% assign n = page.data_id | find_row: "achievements" %}{% assign n = n.needs %}{{ n.goal }} depth charges have to go off within {{ n.within | num }} m of the boat during one encounter, and the boat has to get away from every enemy group afterwards. The charges do not have to be close enough to do damage.

The count goes back to zero as soon as there are no enemies near the boat. How far depth charges reach is on [Diving deep](/how-it-works/diving-deep/).
