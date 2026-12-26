---
title: Coffee
data_id: coffee
---
{% assign rules = site.data.rules.data %}
## Use

One portion gives an officer {{ rules.coffee_energy_percent }}% energy at once and is used up. Energy stops at 100%, so a rested officer wastes it.

## Making it cheaper

{% assign o = "southern-routes" | find_row: "objectives" %}{{ o.id | ref: "objectives" }} lowers the price of imported goods, coffee included.

<table class="data"><thead><tr><th>Stage</th><th class="n">Ships inspected</th><th class="n">Price drop so far</th></tr></thead><tbody>
{% assign names = "bronze,silver,gold" | split: "," %}{% for n in names %}{% for r in o[n] %}{% if r contains "Cheaper Imported Goods" %}{% assign x = site.data.rewards.data | where: "name", r | first %}<tr><td>{{ n | capitalize }}</td><td class="n">{{ o.counts[forloop.parentloop.index0] }}</td><td class="n">{{ x.percent }}%</td></tr>
{% endif %}{% endfor %}{% endfor %}</tbody></table>
