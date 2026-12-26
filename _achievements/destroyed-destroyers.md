---
title: "Destroyed Destroyers"
data_id: "destroyed-destroyers"
group: "Sinking ships"
pic: "ships/tribal-class"
names: ["destroyers"]
---
{% assign n = page.data_id | find_row: "achievements" %}{% assign n = n.needs %}The player has to sink {{ n.goal }} destroyers. The game keeps the count in the Steam statistics, so the ships can be sunk in different campaigns.

## Ships that count

These classes are destroyers in the game. Corvettes and other small escorts do not count.

{% assign t = site.data.ships.data | where: "category", "Destroyer" | where: "in_traffic", true %}<ul>{% for s in t %}{% unless s.built[0].country == "DE" %}<li>{{ s.id | ref: "ships" }}</li>{% endunless %}{% endfor %}</ul>
