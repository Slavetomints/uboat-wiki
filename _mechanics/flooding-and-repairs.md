---
title: Flooding and repairs
names: [leaks, damage control, hull breach, repair, replacement parts, water]
description: "Leaks, flooding and repairs in UBOAT: how fast water comes in by depth, what the pump can hold and how long repairs take."
sources: { Lead: [text, data], Leaks: [data, code, sums], Pumping out: [data, code, sums], Repairs: [data, code], Water in a compartment: [data, code] }
---
{% assign f = site.data.calc.data.flood %}{% assign rules = site.data.rules.data %}
**Flooding** is water that enters a U-boat through leaks. It makes the boat heavier, puts devices out of use and can drown the crew. Leaks come from explosions, collisions and the [pressure of great depth](/how-it-works/diving-deep/).

## Leaks

How fast water comes in depends on the depth, on the size of the hole and on the setting {{ "damage-difficulty" | ref: "settings" }}. A hole in the hull lets in {{ f.big | round }} times as much as a broken pipe or hatch. The table is for Medium, with normal air pressure in the boat.

<table class="data"><thead><tr><th>Depth</th><th class="n">Pipe or hatch</th><th class="n">Hole in the hull</th></tr></thead><tbody>
{% assign depths = "10,25,50,100,150,200" | split: "," %}{% for d in depths %}{% assign l = d | times: f.per_m | plus: f.extra | times: f.open | times: 1000 | times: f.damage[1] %}<tr><td>{{ d }} m</td><td class="n">{{ l | round: 1 }} litres a second</td><td class="n">{{ l | times: f.big | round }} litres a second</td></tr>
{% endfor %}</tbody></table>

- On Easy the flow is {{ f.damage[0] | divided_by: f.damage[1] | times: 100 | round }}% of these numbers, and on Hard {{ f.damage[2] | divided_by: f.damage[1] | times: 100 | round }}%.
- A crew member who blocks a leak cuts it to {{ f.plugged | times: 100 | round }}%.
- Coming up slows every leak, because the pressure outside falls.
- Closing the hatches of a room keeps the water there. The air that is trapped with it also slows the leak.

## Pumping out

The {{ "pump" | ref: "stations" }} takes up to {{ f.pump | round }} litres a second out of the boat, from every room that it is connected to at the same time. It gets weaker with depth. The volume of each room and the depth at which the pump stops are on the [Repair and flooding calculator](/calculators/flooding/).

## Repairs

Broken parts and leaks are repaired by hand. A part takes {{ f.repair | round }} seconds for each point of health, and a leak has one point.

- Engineers and sailors work at full speed. Leaders and radiomen take three times as long.
- {{ "handyman" | ref: "crew" }} makes repairs {{ rules.handyman_speed }} times as fast.
- The alarm speeds up all work by {{ rules.alarm_work_percent }}%.
- [Tired](/how-it-works/energy/) people work more slowly.
- A part that is completely broken needs {{ "replacement-parts" | ref: "supplies", "replacement parts" }}. This includes every leak. {{ "thrifty" | ref: "crew" }} gets scrap back from each one.

## Water in a compartment

Nobody can repair under water without a {{ "rebreather" | ref: "supplies" }}. Wounded people in a flooded room have to be carried out, because treatment is not possible there.
