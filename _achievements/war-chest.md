---
title: "War Chest"
data_id: "war-chest"
group: "Career"
names: ["million", "money achievement"]
---
{% assign n = page.data_id | find_row: "achievements" %}{% assign n = n.needs %}You need {{ n.goal | num }} budget in hand at once.

## Getting there

- What pays and what costs is on [Money](/how-it-works/money/).
- Sinking large tankers and warships pays the most. See [Compare ships](/compare/ships/).
