---
title: Repair and flooding calculator
order: 14
calc: flooding
uses: [flood]
gives: How fast a leak fills a compartment, whether the pump keeps up and how long the repair takes
names: [leak, flooding, trim pump, bilge pump, hull breach, water, repair time]
description: "UBOAT repair and flooding calculator: leak rate by depth, trim pump output, time until a compartment floods and repair time."
sources: { Leaks: [data, code], Trim pump: [data, code, sums], Compartments: [data, sums], Repairs: [data, code], Not included: [code] }
---
{% assign f = site.data.calc.data.flood %}
## Leaks

<p class="formula">litres per second = (outside pressure + {{ f.extra }} - air pressure inside) × size × {{ f.open | times: 1000 | round: 2 }} × damage difficulty</p>

- Size is {{ f.small | num }} for a pipe or hatch and {{ f.big | num }} for a hole in the hull.
- Damage difficulty is {{ f.damage[0] }} on Easy, {{ f.damage[1] }} on Medium and {{ f.damage[2] | num }} on Hard.
- Someone blocking a leak cuts it to {{ f.plugged | times: 100 | round }}%.
- Pressure goes up by 1 atm for every 10 m, so coming up slows every leak.
- Water squeezes the air in a closed compartment, which slows the leak as it fills.

The game shows the flow of a leak when you point at it.

## Trim pump

The pump empties every compartment it is connected to at the same time. It gets weaker with depth and stops at the depth in the table.

<p class="formula">litres per second = {{ f.pump | num }} × share × (1 - depth ÷ stops at)</p>

{% assign b = f.boats | where: "id", "type-viic" | first %}{% assign s = f.boats | where: "id", "type-iia" | first %}
The pump's own text in the game counts down to 200 m instead. The water does not follow that number.

## Compartments

<div class="scroll"><table class="data"><thead><tr><th>Type VII</th><th class="n">Volume</th><th class="n">Pump share</th><th class="n">Pump stops at</th></tr></thead><tbody>
{% for r in b.rooms %}<tr><td>{{ r.name }}</td><td class="n">{{ r.m3 }} m³</td><td class="n">{% if r.pump > 0 %}{{ r.pump | times: 100 | round }}%{% else %}Not connected{% endif %}</td><td class="n">{% if r.pump > 0 %}{{ r.pump_to | num }} m{% endif %}</td></tr>
{% endfor %}</tbody></table></div>

<div class="scroll"><table class="data"><thead><tr><th>Type II</th><th class="n">Volume</th><th class="n">Pump share</th><th class="n">Pump stops at</th></tr></thead><tbody>
{% for r in s.rooms %}<tr><td>{{ r.name }}</td><td class="n">{{ r.m3 }} m³</td><td class="n">{% if r.pump > 0 %}{{ r.pump | times: 100 | round }}%{% else %}Not connected{% endif %}</td><td class="n">{% if r.pump > 0 %}{{ r.pump_to | num }} m{% endif %}</td></tr>
{% endfor %}</tbody></table></div>

## Repairs

- Almost every part takes {{ f.repair | num }} seconds for each point of health. Leaks have 1 point.
- Engineers and sailors work at full speed. Leaders and radiomen take 3 times as long.
- {{ "handyman" | ref: "crew" }}, {{ "a-matter-of-survival" | ref: "perks" }} and the alarm speed it up, and they multiply.
- A part at 0 health needs a {{ "replacement-parts" | ref: "supplies", "replacement part" }}. That includes every leak.

## Not included

- Open hatches between compartments, which let water and air through.
- Walking to the leak, and tired or stressed crew.
