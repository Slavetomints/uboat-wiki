---
title: "Destroyed Destroyers"
data_id: "destroyed-destroyers"
group: "Sinking ships"
pic: "ships/tribal-class"
names: ["destroyers"]
---
{% assign n = page.data_id | find_row: "achievements" %}{% assign n = n.needs %}Sink {{ n.goal }} of them. The game keeps count in your Steam stats, so they can be spread over several campaigns.

## Ships that count

The game files class these as destroyers. Corvettes don't count.

{% assign t = site.data.ships.data | where: "category", "Destroyer" | where: "in_traffic", true %}<ul>{% for s in t %}{% unless s.built[0].country == "DE" %}<li>{{ s.id | ref: "ships" }}</li>{% endunless %}{% endfor %}</ul>
