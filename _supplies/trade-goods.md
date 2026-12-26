---
title: "Trade goods"
layout: "plain"
overview: true
names: ["cargo", "loot", "gold"]
description: "Trade goods in UBOAT: what every cargo costs, how much fits in a slot and what selling pays."
sources: {"Prices": ["data"], "Selling": ["data", "code"]}
---
{% assign ids = "iron-ore,coal,lumber,tea,tobacco,grains,rubber,tire,gold,valuables,money" | split: "," %}{% assign rules = site.data.rules.data %}
**Trade goods** are cargoes that have no use on board. They can be sold in port for budget.

## Prices

<div class="scroll"><table class="data"><thead><tr><th></th><th>Goods</th><th class="n">Cost</th><th class="n">Fits in one slot</th></tr></thead><tbody>
{% for id in ids %}{% assign i = id | find_row: "supplies" %}<tr><td class="thumb">{% include pic.html kind="items" id=i.id alt="" %}</td><td id="{{ i.id }}">{{ i.id | ref: "supplies" }}</td><td class="n">{{ i.price | price }}</td><td class="n">{{ i.stack | num }}</td></tr>
{% endfor %}</tbody></table></div>

## Selling

The port pays {{ rules.sell_percent }}% of the buying price. Prices change with the setting {{ "economic-difficulty" | ref: "settings" }}, as described on [Money](/how-it-works/money/).
