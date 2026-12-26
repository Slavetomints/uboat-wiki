---
title: "Food"
layout: "plain"
data_ids: ["exotic-fruits", "vegetables", "fresh-bread", "canned-bread", "dried-potatoes", "sausages", "meatballs", "preserved-pork", "canned-meat", "canned-fish", "dried-fish", "cheese"]
names: ["provisions", "hunger", "cook"]
description: "Food in UBOAT: every kind of provision, what it costs and how much fits in a slot."
sources: {"Prices": ["data"], "Cooking": ["text"]}
---
## Prices

<div class="scroll"><table class="data"><thead><tr><th></th><th>Food</th><th class="n">Cost</th><th class="n">Fits in one slot</th></tr></thead><tbody>
{% for i in site.data.food.data %}<tr><td class="thumb">{% include pic.html kind="food" id=i.id alt="" %}</td><td id="{{ i.id }}">{{ i.name }}</td><td class="n">{% assign z = i.price[1] %}{% if z > 0 %}{{ i.price | price }}{% endif %}</td><td class="n">{{ i.stack }}</td></tr>
{% endfor %}</tbody></table></div>

## Cooking

Food has to be in the galley before the cook can use it. An officer with the {{ "cook" | ref: "crew" }} skill can work there, which helps discipline.
