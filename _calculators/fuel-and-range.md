---
title: Fuel and range calculator
order: 3
calc: fuel
uses: [boats, fuel, travel]
gives: How far and how long your fuel lasts in every gear
names: [fuel calculator, range calculator, fuel consumption, best speed]
description: "UBOAT fuel and range calculator: distance and days at sea for every U-boat and diesel gear, the most efficient gear, and fuel for a trip."
sources: { How it is worked out: [data, code, sums], Travel system: [data, code], Every boat with full tanks: [data, sums] }
---
{% assign c = site.data.calc.data %}
## How it is worked out

- Fuel a day = litres an hour × 24 × {{ c.fuel.tonnes_per_litre | times: 1000 | round: 3 }} kg
- Time = fuel left ÷ fuel used an hour
- Distance = time × speed in that gear

<div class="scroll"><table class="data"><thead><tr><th>Diesel gear</th><th class="n">Litres an hour</th></tr></thead><tbody>{% for g in c.fuel.gears %}<tr><td>{{ forloop.index }}</td><td class="n">{{ g.litres }}</td></tr>{% endfor %}</tbody></table></div>

Every boat burns the same in the same gear. The speeds are the ones the game expects in calm water. Charging the battery burns extra, which is on [Battery and air](/calculators/battery-and-air/).

## Travel system

{% assign near = c.travel[1] %}{% assign sea = c.travel[2] %}On Realistic, the default, everything runs on the same clock.

On Dynamic, the boat moves and burns fuel up to {{ sea.speed }} times as fast on the open sea, so a trip takes fewer days but the same fuel. It drops back to normal near land and enemies, or when the bottom is close, and slows down as you get near ships you have spotted. With nobody at the navigation table you cover up to 15% less for the same fuel.

## Every boat with full tanks

<div class="scroll"><table class="data"><thead><tr><th>Boat</th><th class="n">Tanks</th>{% for g in c.fuel.gears %}<th class="n">Gear {{ forloop.index }}</th>{% endfor %}</tr></thead><tbody>
{% for b in c.boats %}<tr><td>{{ b.id | ref: "boats" }}</td><td class="n">{{ b.tank | divided_by: 1000.0 | num }} t</td>{% for g in c.fuel.gears %}<td class="n">{% assign use = g.litres | times: c.fuel.tonnes_per_litre %}{% assign k = b.diesel_kmh[forloop.index0] %}{{ b.tank | divided_by: 1000.0 | divided_by: use | times: k | round | num }} km</td>{% endfor %}</tr>
{% endfor %}</tbody></table></div>
