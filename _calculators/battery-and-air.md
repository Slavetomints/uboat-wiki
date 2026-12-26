---
title: Battery and air calculator
order: 4
calc: battery
uses: [boats, energy, air, fuel, travel]
gives: How long you can stay under, and how long recharging takes
names: [battery calculator, oxygen, air supply, time underwater, recharge]
description: "UBOAT battery and air calculator: time underwater by speed and crew size, distance on batteries, which runs out first, and recharging time."
sources: { How it is worked out: [data, code, sums], Travel system: [data, code], Full battery: [data, sums] }
---
{% assign c = site.data.calc.data %}{% assign e = c.energy %}
## How it is worked out

{% assign hour = e.scale | times: 360000 %}- Motors use {{ e.motor | times: e.motor_times | times: hour | round: 1 }}% × motor power of a standard battery every hour, ventilation {{ e.ventilation | times: hour | round: 1 }}% and the gyrocompass {{ e.gyro | times: hour | round: 1 }}%.
- Each person uses {{ c.travel[0].person | times: 360000 | round: 2 }}% of the air every hour on Realistic travel and {{ c.travel[1].person | times: 360000 | round: 2 }}% on Dynamic, times {{ c.air.silent }} on silent run.
- Ventilation gives back {{ c.air.ventilation | times: 360000 | round: 1 }}% an hour at first. It has a store worth {{ c.air.store | times: 100 | round }}% of the boat's air and gives less as the store empties.
- Charging adds amps × {{ hour | divided_by: c.boats[0].battery_ah | round: 1 }}% of a standard battery every hour, with ventilation and the gyrocompass taken off.

<div class="scroll"><table class="data"><thead><tr><th>Gear</th><th class="n">Motor power</th><th class="n">Charging current</th><th class="n">Extra fuel while charging</th></tr></thead><tbody><tr><td>Stopped</td><td class="n">0</td><td class="n">{{ e.stopped_amps | round: 1 }} A</td><td class="n">{{ e.stopped_litres }} L an hour</td></tr>{% for g in e.gears %}{% assign d = c.fuel.gears[forloop.index0] %}<tr><td>{{ forloop.index }}</td><td class="n">{{ g.power }}</td><td class="n">{{ d.charge_amps | round: 1 }} A</td><td class="n">{{ d.charge_litres }} L an hour</td></tr>{% endfor %}</tbody></table></div>

Pumps, compressors, loading and potassium absorbers are left out. Pumps and compressors shorten the battery time, and absorbers make the air last longer. The results have not been checked in the running game yet.

## Travel system

{% assign near = c.travel[1] %}{% assign sea = c.travel[2] %}Realistic is the default. On Dynamic, people use air {{ near.person | divided_by: c.travel[0].person | round: 1 }} times as fast. On the open sea the motors also drain the battery up to {{ sea.motor_speed | round }} times as fast, and the diesels charge it up to {{ sea.speed }} times as fast, but the boat moves faster to match. Air and ventilation keep to the normal clock, so one battery takes you much further there. Near land and enemies the speed-up stops.

## Full battery

How long the standard battery lasts with ventilation and the gyrocompass on.

<div class="scroll"><table class="data"><thead><tr><th>Electric gear</th><th class="n">Speed under water</th><th class="n">Lasts</th></tr></thead><tbody>
{% assign other = e.ventilation | plus: e.gyro %}{% for g in e.gears %}{% assign use = e.motor | times: e.motor_times | times: g.power | plus: other | times: e.scale | times: 3600 %}<tr><td>{{ forloop.index }}</td><td class="n">{{ c.boats[0].motor_under_kmh[forloop.index0] }} km/h</td><td class="n">{{ 1.0 | divided_by: use | round: 1 }} hours</td></tr>
{% endfor %}</tbody></table></div>
