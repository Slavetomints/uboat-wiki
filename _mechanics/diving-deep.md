---
title: Diving deep
names: [crush depth, test depth, hull, pressure]
description: "How deep every U-boat can dive in UBOAT, what happens below the limit and which depth charges still reach you there."
sources: { Hull limits: [data, code, sums], Leaks from pressure: [data, code, sums], Out of reach: [data, code, sums], Costs of depth: [code] }
---
{% assign rules = site.data.rules.data %}{% assign st = site.data.stress.data %}
## Hull limits

<table class="data"><thead><tr><th>Boat</th><th class="n">Test depth</th><th class="n">Hull fails below</th><th class="n">Leaks start at about</th></tr></thead><tbody>
{% for b in site.data.boats.data %}{% assign fl = site.data.calc.data.flood.boats | where: "id", b.id | first %}<tr><td>{{ b.id | ref: "boats" }}</td><td class="n">{{ b.screen["Test depth"] | remove: " meters" }} m</td><td class="n">{{ fl.gauge }} m</td><td class="n">{{ fl.leaks_from }} m</td></tr>
{% endfor %}</tbody></table>

Going below the hull limit starts a {{ rules.crush_seconds }} second countdown, and the boat is lost at the end of it. Coming back above the limit stops it. These are readings on your gauge. The limit in the game files is 2 m deeper, because the gauge shows the depth of the deck.

## Leaks from pressure

Pipes and hatches are built for less than the hull is. Below the last column they can start leaking on their own, and every extra metre makes it much more likely. The [Depth calculator](/calculators/depth/) works out the chance, and the [Repair and flooding calculator](/calculators/flooding/) shows how fast the water comes in.

## Out of reach

{% depth_scale %}

A boat below the end of a pale bar cannot be hurt by that type. More on [Depth charges](/enemy-equipment/depth-charges/).

## Costs of depth

Stress builds {{ st.depths.last.times }} times as fast below {{ st.depths.last.below }} m as it does between {{ st.depths[0].below }} and {{ st.depths[1].below }} m. The steps are on [Stress and discipline](/how-it-works/stress-and-discipline/).
