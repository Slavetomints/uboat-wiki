---
title: Diving deep
names: [crush depth, test depth, hull, pressure]
description: "How deep every U-boat can dive in UBOAT, what happens below the limit and which depth charges still reach you there."
sources: { Hull limits: [data, code, sums], Leaks from pressure: [data, code, sums], Out of reach: [data, code, sums], Costs of depth: [code] }
---
{% assign rules = site.data.rules.data %}{% assign st = site.data.stress.data %}
**Diving deep** protects a U-boat from lookouts, radar and part of the depth charges, but the pressure of the water grows with every metre and in the end destroys the boat. This article gives the limits of each boat and what happens near them.

## Hull limits

Every boat has three depths that matter. The test depth is what the game shows on the screen of the boat. Leaks begin to appear by themselves at another depth, and at the hull limit the boat is lost.

<table class="data"><thead><tr><th>Boat</th><th class="n">Test depth</th><th class="n">Hull fails below</th><th class="n">Leaks start at about</th></tr></thead><tbody>
{% for b in site.data.boats.data %}{% assign fl = site.data.calc.data.flood.boats | where: "id", b.id | first %}<tr><td>{{ b.id | ref: "boats" }}</td><td class="n">{{ b.screen["Test depth"] | remove: " meters" }} m</td><td class="n">{{ fl.gauge }} m</td><td class="n">{{ fl.leaks_from }} m</td></tr>
{% endfor %}</tbody></table>

When the boat goes below its hull limit, a countdown of {{ rules.crush_seconds }} seconds starts, and the boat is lost at the end of it. Coming back above the limit stops the countdown. The numbers in the table are what the depth gauge shows. The limit in the game files is 2 m deeper, because the gauge shows the depth of the deck.

## Leaks from pressure

The pipes and hatches of the boat are weaker than its hull. Below the depth in the last column they can start to leak without any damage from outside, and every metre further down makes this much more likely. The [Depth calculator](/calculators/depth/) works out the chance, and the [Repair and flooding calculator](/calculators/flooding/) shows how fast the water comes in.

## Out of reach

Depth charges and other weapons only go off down to a certain depth. The scale shows how deep each of them reaches.

{% depth_scale %}

The pale part of a bar is the reach of the explosion below the deepest setting. A boat below the end of the pale bar cannot be hurt by that weapon. More on [Depth charges](/enemy-equipment/depth-charges/).

## Costs of depth

The crew feels the depth as well. Stress builds {{ st.depths.last.times }} times as fast below {{ st.depths.last.below }} m as it does between {{ st.depths[0].below }} and {{ st.depths[1].below }} m. The steps are on [Stress and discipline](/how-it-works/stress-and-discipline/).
