---
title: "Carrier Hunter"
data_id: "carrier-hunter"
group: "Sinking ships"
pic: "ships/bogue-class"
names: ["aircraft carrier", "escort carrier"]
---
{% assign n = page.data_id | find_row: "achievements" %}{% assign n = n.needs %}Sink {{ n.goal }} of them. The game keeps count in your Steam stats, so they can be spread over several campaigns. Each one has to come from a convoy.

## Carriers

{% assign t = site.data.ships.data | where: "category", "Escort Carrier" | where: "in_traffic", true %}<ul>{% for s in t %}<li>{{ s.id | ref: "ships" }}</li>{% endfor %}</ul>
