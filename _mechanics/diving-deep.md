---
title: Diving deep
names: [crush depth, test depth, hull, pressure]
description: "How deep every U-boat can dive in UBOAT, what happens below the limit and which depth charges still reach you there."
sources: { Hull limits: [data, code], Out of reach: [data, code, sums], Costs of depth: [code] }
---
{% assign rules = site.data.rules.data %}{% assign st = site.data.stress.data %}
## Hull limits

<table class="data"><thead><tr><th>Boat</th><th class="n">Test depth</th><th class="n">Hull fails below</th></tr></thead><tbody>
{% for b in site.data.boats.data %}<tr><td>{{ b.id | ref: "boats" }}</td><td class="n">{{ b.screen["Test depth"] | remove: " meters" }} m</td><td class="n">{{ b.crush | num }} m</td></tr>
{% endfor %}</tbody></table>

Going below the last number starts a {{ rules.crush_seconds }} second countdown, and the boat is lost at the end of it. Coming back above the limit stops it.

## Out of reach

{% depth_scale %}

A boat below the end of a pale bar cannot be hurt by that type. More on [Depth charges](/enemy-equipment/depth-charges/).

## Costs of depth

Stress builds {{ st.depths.last.times }} times as fast below {{ st.depths.last.below }} m as it does between {{ st.depths[0].below }} and {{ st.depths[1].below }} m. The steps are on [Stress and discipline](/how-it-works/stress-and-discipline/).
