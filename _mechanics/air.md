---
title: Air on board
names: [oxygen, air supply, CO2, carbon dioxide, suffocation, ventilation, breathing]
description: "How long the air lasts in a U-boat in UBOAT by crew size, what refreshes it and what stretches it."
sources: { Lead: [text, data], How long it lasts: [data, code, sums], Stretching the supply: [data, code, sums], Fresh air: [data, code], On Dynamic travel: [data, code] }
---
{% assign c = site.data.calc.data %}{% assign rules = site.data.rules.data %}{% assign man = c.travel[0].person %}
The **air on board** is the oxygen that the crew of a submerged U-boat breathes. {% assign full = c.boats[3].crew | times: man | times: 3600 %}With the {{ c.boats[3].crew }} people of a Type VII it lasts about {{ 1.0 | divided_by: full | round }} hours. It can only be renewed at the surface or through a snorkel.

## How long it lasts

Everybody on board uses the same amount, {{ man | times: 360000 | round: 2 }}% of the boat's air every hour. The supply is the same in every type of boat, so a Type II with its small crew can stay down longer than a Type VII.

<table class="data"><thead><tr><th>People on board</th><th class="n">Air lasts</th><th class="n">On silent run</th></tr></thead><tbody>
{% assign crews = "10,14,16,18,20,22,24" | split: "," %}{% for n in crews %}{% assign k = n | plus: 0 %}{% assign h = man | times: k | times: 3600 %}<tr><td>{{ n }}</td><td class="n">{{ 1.0 | divided_by: h | round }} hours</td><td class="n">{{ 1.0 | divided_by: h | divided_by: c.air.silent | round }} hours</td></tr>
{% endfor %}</tbody></table>

Survivors and captives breathe as well and shorten the time.

## Stretching the supply

- {{ "ventilation" | ref: "stations" }} gives back {{ c.air.ventilation | times: 360000 | round: 1 }}% an hour at first. It draws on a store worth {{ c.air.store | times: 100 | round }}% of the boat's air, and gives less and less as the store empties.
- {{ "potassium-absorbers" | ref: "supplies" }} remove carbon dioxide. One unit gives back {{ rules.absorber_air_percent }}% of the boat's air within {{ rules.absorber_seconds }} seconds.
- Blue [cabin lights](/how-it-works/cabin-lights/) and silent running lower what the crew uses.

## Fresh air

At the surface the air renews itself through the open conning tower hatch. At periscope depth the {{ "snorkel" | ref: "upgrades" }} does the same. The two compressors take air out of the boat to fill the ballast tanks, and use only {{ site.data.station_rules.data.compress_air }}% as much of it while fresh air is coming in.

## On Dynamic travel

The numbers are for Realistic, the default {{ "travel-system" | ref: "settings", "travel system" }}. On Dynamic, people use air {{ c.travel[1].person | divided_by: man | round: 1 }} times as fast.
