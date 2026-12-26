---
title: "Carrier Hunter"
data_id: "carrier-hunter"
group: "Sinking ships"
pic: "ships/bogue-class"
names: ["aircraft carrier", "escort carrier"]
---
{% assign n = page.data_id | find_row: "achievements" %}{% assign n = n.needs %}The player has to sink {{ n.goal }} aircraft carriers, and each one has to come from a convoy. The game keeps the count in the Steam statistics, so the ships can be sunk in different campaigns.

## Carriers

{% assign t = site.data.ships.data | where: "category", "Escort Carrier" | where: "in_traffic", true %}<ul>{% for s in t %}<li>{{ s.id | ref: "ships" }}</li>{% endfor %}</ul>
