---
title: "Multitasking"
data_id: "multitasking"
group: "Sinking ships"
pic: "torpedoes/g7a-torpedo-t1-pi1"
names: ["three ships"]
---
{% assign n = page.data_id | find_row: "achievements" %}{% assign n = n.needs %}Your torpedoes have to hit {{ n.ships }} different ships. Each hit counts for {{ n.seconds }} seconds, and another hit on the same ship starts its {{ n.seconds }} seconds again.

## Good to know

- The ships don't have to sink.
- A dud does no damage, so it doesn't count. See [Torpedo duds](/how-it-works/torpedo-duds/).
