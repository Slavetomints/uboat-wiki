---
title: Batteries
names: [battery, electric motors, power, recharging, accumulators, energy]
description: "How batteries drain and charge in UBOAT: how long a U-boat can stay under in every gear, what uses power and how fast the diesels recharge it."
sources: { Lead: [text, data], What uses power: [data, code, sums], Time under water: [data, code, sums], Charging: [data, code, sums], Larger batteries: [data], On Dynamic travel: [data, code] }
---
{% assign c = site.data.calc.data %}{% assign e = c.energy %}{% assign hour = e.scale | times: 360000 %}
The **batteries** of a U-boat feed its electric motors, which drive it under water, where the diesels get no air. When they are empty, the boat cannot move until it comes up and charges them. All boats in *UBOAT* have batteries that last for the same time.

## What uses power

<table class="data"><thead><tr><th>Use</th><th class="n">Share of a full battery every hour</th></tr></thead><tbody>
{% for g in e.gears %}<tr><td>Electric motors, gear {{ forloop.index }}</td><td class="n">{{ e.motor | times: e.motor_times | times: g.power | times: hour | round: 1 }}%</td></tr>
{% endfor %}<tr><td>{{ "ventilation" | ref: "stations" }}</td><td class="n">{{ e.ventilation | times: hour | round: 1 }}%</td></tr>
<tr><td>{{ "gyrocompass" | ref: "stations" }}</td><td class="n">{{ e.gyro | times: hour | round: 1 }}%</td></tr></tbody></table>

The {{ "pump" | ref: "stations" }} and the {{ "electric-compressor" | ref: "stations" }} also run on the batteries. An officer at the {{ "electric-engines" | ref: "stations" }} makes the motors use less.

## Time under water

How long the standard battery lasts depends on the gear and on the ventilation. All boats have the same speed under water.

{% assign seven = c.boats[3] %}<div class="scroll"><table class="data"><thead><tr><th>Gear</th><th class="n">Speed</th><th class="n">Lasts</th><th class="n">Distance</th><th class="n">Without ventilation</th><th class="n">Distance</th></tr></thead><tbody>
{% for g in e.gears %}{% assign v = seven.motor_under_kmh[forloop.index0] %}{% assign m = e.motor | times: e.motor_times | times: g.power | plus: e.gyro %}{% assign a = m | plus: e.ventilation | times: e.scale | times: 3600 %}{% assign b = m | times: e.scale | times: 3600 %}{% assign h = 1.0 | divided_by: a %}{% assign k = 1.0 | divided_by: b %}<tr><td>{{ forloop.index }}</td><td class="n">{{ v }} km/h</td><td class="n">{{ h | round: 1 }} hours</td><td class="n">{{ h | times: v | round }} km</td><td class="n">{{ k | round: 1 }} hours</td><td class="n">{{ k | times: v | round }} km</td></tr>
{% endfor %}</tbody></table></div>

The gyrocompass is switched on in both cases. Ventilation uses as much power as the motors do in gear 4. In the slowest gears without it, the crew runs out of [air](/how-it-works/air/) before the batteries are empty.

## Charging

The diesels charge the batteries on the surface or at the depth of the {{ "snorkel" | ref: "upgrades" }}. The current is highest when the boat is stopped, and charging burns fuel on top of what the engines need.

<table class="data"><thead><tr><th>Diesel gear</th><th class="n">Current</th><th class="n">Extra fuel</th></tr></thead><tbody>
<tr><td>Stopped</td><td class="n">{{ e.stopped_amps | round: 1 }} A</td><td class="n">{{ e.stopped_litres }} L an hour</td></tr>
{% for g in c.fuel.gears %}<tr><td>{{ forloop.index }}</td><td class="n">{{ g.charge_amps | round: 1 }} A</td><td class="n">{{ g.charge_litres }} L an hour</td></tr>
{% endfor %}</tbody></table>

The [Battery and air calculator](/calculators/battery-and-air/) gives the time for any charge.

## Larger batteries

Three upgrades raise the capacity. They replace each other.

<table class="data"><thead><tr><th>Battery</th><th class="n">Capacity</th></tr></thead><tbody>
{% for b in e.batteries %}<tr><td>{% if b.id %}{{ b.id | ref: "upgrades" }}{% else %}{{ b.name }}{% endif %}</td><td class="n">{{ b.extra | times: 100 | plus: 100 | round }}%</td></tr>
{% endfor %}</tbody></table>

## On Dynamic travel

{% assign sea = c.travel[2] %}The numbers above are for Realistic, the default {{ "travel-system" | ref: "settings", "travel system" }}. On Dynamic, the motors drain the batteries up to {{ sea.motor_speed | round }} times as fast on the open sea, and the diesels charge them up to {{ sea.speed }} times as fast. The boat moves faster to match, so the distance stays the same.
