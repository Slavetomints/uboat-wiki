---
title: Fuel
names: [fuel consumption, range, diesel, oil, running dry]
description: "Fuel in UBOAT: what the diesels burn in every gear, how far each U-boat gets on full tanks and which gear is the most economical."
sources: { Lead: [text, data], Use by gear: [data, code, sums], Range on full tanks: [data, sums], What saves fuel: [data, code, text], On Dynamic travel: [data, code] }
---
{% assign c = site.data.calc.data %}{% assign fx = site.data.station_rules.data %}{% assign rules = site.data.rules.data %}
**Fuel** drives the diesel engines of a U-boat, which move it on the surface and charge its batteries. The size of the tanks decides how far from its port a boat can work.

## Use by gear

Every boat burns the same amount in the same gear.

<table class="data"><thead><tr><th>Diesel gear</th><th class="n">An hour</th><th class="n">A day</th><th class="n">Type II speed</th><th class="n">Type VII speed</th></tr></thead><tbody>
{% for g in c.fuel.gears %}{% assign i = forloop.index0 %}<tr><td>{{ forloop.index }}</td><td class="n">{{ g.litres }} L</td><td class="n">{{ g.litres | times: 24 | times: c.fuel.tonnes_per_litre | round: 2 }} t</td><td class="n">{{ c.boats[0].diesel_kmh[i] }} km/h</td><td class="n">{{ c.boats[3].diesel_kmh[i] }} km/h</td></tr>
{% endfor %}</tbody></table>

Charging the [batteries](/how-it-works/batteries/) burns extra fuel. The speeds are for calm water.

## Range on full tanks

<div class="scroll"><table class="data"><thead><tr><th>Boat</th><th class="n">Tanks</th>{% for g in c.fuel.gears %}<th class="n">Gear {{ forloop.index }}</th>{% endfor %}</tr></thead><tbody>
{% for b in c.boats %}<tr><td>{{ b.id | ref: "boats" }}</td><td class="n">{{ b.tank | divided_by: 1000.0 | num }} t</td>{% for g in c.fuel.gears %}<td class="n">{% assign use = g.litres | times: c.fuel.tonnes_per_litre %}{% assign k = b.diesel_kmh[forloop.index0] %}{{ b.tank | divided_by: 1000.0 | divided_by: use | times: k | round | num }} km</td>{% endfor %}</tr>
{% endfor %}</tbody></table></div>

The [Fuel and range calculator](/calculators/fuel-and-range/) works out a trip from the fuel that is left.

## What saves fuel

- An officer at the {{ "diesel-engines" | ref: "stations" }} with one sailor lowers the use by {{ fx.diesel_fuel[0] }}%, and with two sailors by {{ fx.diesel_fuel[1] }}%.
- An officer at the {{ "navigators-station" | ref: "stations" }} saves {{ fx.nav_fuel[0] }}% with one sailor and {{ fx.nav_fuel[1] }}% with two.

Fuel is bought in port.

## On Dynamic travel

{% assign sea = c.travel[2] %}On Realistic, the default {{ "travel-system" | ref: "settings", "travel system" }}, the engines run on the same clock as everything else. On Dynamic, the boat moves and burns fuel up to {{ sea.speed }} times as fast on the open sea. A trip takes fewer days there, but the same amount of fuel.
