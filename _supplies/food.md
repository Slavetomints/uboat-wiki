---
title: "Food"
layout: "plain"
overview: true
names: ["provisions", "hunger", "cook"]
description: "Food in UBOAT: every kind of provision, what it costs and how much fits in a slot."
sources: {"Prices": ["data"], "How much the crew eats": ["data","code","sums"], "Cooking": ["data","code","text"], "Running out": ["data","code","sums"]}
---
**Food** keeps the crew of a U-boat fed at sea. It is bought in port and kept in the [galley](/stations/galley/) and the main storage. There are many kinds, and having several of them in the galley raises discipline.

## Prices

Kinds without a price in the table have none in the game files.

<div class="scroll"><table class="data"><thead><tr><th></th><th>Food</th><th class="n">Cost</th><th class="n">Fits in one slot</th></tr></thead><tbody>
{% for i in site.data.food.data %}<tr><td class="thumb">{% include pic.html kind="food" id=i.id alt="" %}</td><td id="{{ i.id }}">{{ i.id | ref: "supplies" }}</td><td class="n">{% assign z = i.price[1] %}{% if z > 0 %}{{ i.price | price }}{% endif %}</td><td class="n">{{ i.stack }}</td></tr>
{% endfor %}</tbody></table></div>

{% assign f = site.data.calc.data.food %}## How much the crew eats

Every person on board eats {{ f.a_day }} units a day, so a full slot of {{ f.stack }} feeds 20 people for {{ f.stack | divided_by: f.a_day | divided_by: 20 | round }} days. Food is only used up at sea. The [Food supplies calculator](/calculators/food-supplies/) works it out for your crew.

## Cooking

Food is eaten from the galley, and somebody working there makes more of it.

- Food has to be in the galley to be eaten. When the galley is empty, one kind is brought over from the main storage.
- With someone cooking, every extra kind of food in the galley raises discipline, but the crew also eats more: 4 kinds use twice as much as 1, and 9 kinds three times as much.
- With nobody in the galley, the crew eats {{ f.no_cook }} times as much and loses discipline.
- An officer with the {{ "cook" | ref: "crew" }} skill can work there, which raises discipline further.

## Running out

At sea with no food in the galley or the main storage, the crew gets hungrier in steps. Each step puts a lower limit on [discipline](/how-it-works/stress-and-discipline/) and makes illness more common. It ends when the boat docks or there is food in the galley again.

<div class="scroll"><table class="data"><thead><tr><th>Step</th><th class="n">Game minutes after the step before</th><th class="n">Most discipline you can have</th><th class="n">Discipline lost</th><th class="n">Someone falls ill about every</th></tr></thead><tbody>
{% for x in f.phases %}{% assign m = x.after | divided_by: 60.0 | round %}<tr><td>{{ x.name }}</td><td class="n">{{ m }}</td><td class="n">{{ x.discipline | round }}%</td><td class="n">× {{ x.loss }}</td><td class="n">{{ x.ill }} min</td></tr>
{% endfor %}</tbody></table></div>
