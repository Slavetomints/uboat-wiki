---
title: "War Chest"
data_id: "war-chest"
group: "Career"
names: ["million", "money achievement"]
---
{% assign n = page.data_id | find_row: "achievements" %}{% assign n = n.needs %}The player has to hold {{ n.goal | num }} budget at the same moment. Money that has already been spent does not count.

What pays and what costs money is described on [Money](/how-it-works/money/). The reward for sinking each ship is on [Compare ships](/compare/ships/).
