---
title: "Noisy Hunter"
data_id: "noisy-hunter"
group: "Sinking ships"
pic: "ships/t2"
names: ["tanker explosion"]
---
{% assign n = page.data_id | find_row: "achievements" %}{% assign n = n.needs %}A tanker has to explode after an attack by the boat, while an enemy warship that is still able to fight is within {{ n.within | num }} m of it. A tanker that floods and sinks without an explosion does not count.

Tankers sail in convoys, where escorts are usually close by.

## Tankers

{% assign t = site.data.ships.data | where: "category", "Tanker" %}<ul>{% for s in t %}<li>{{ s.id | ref: "ships" }}</li>{% endfor %}</ul>
