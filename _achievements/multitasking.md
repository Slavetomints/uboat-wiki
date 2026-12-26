---
title: "Multitasking"
data_id: "multitasking"
group: "Sinking ships"
pic: "torpedoes/g7a-torpedo-t1-pi1"
names: ["three ships"]
---
{% assign n = page.data_id | find_row: "achievements" %}{% assign n = n.needs %}The boat has to hit {{ n.ships }} different ships with torpedoes in a short time. Each hit counts for {{ n.seconds }} seconds. Another hit on the same ship starts its {{ n.seconds }} seconds again.

The ships do not have to sink. A torpedo that fails to explode does no damage and does not count. How often that happens is on [Torpedo duds](/how-it-works/torpedo-duds/).
