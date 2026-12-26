---
title: Stress and discipline
names: [stress, discipline, morale, panic, fatigue]
description: "Stress and discipline in UBOAT: how fast stress builds by depth, what discipline does to it, what happens at 100% and how to get discipline back."
sources: { Depth: [code], What else adds stress: [data, code, sums], Discipline: [code, sums], At 100% stress: [data, code], Getting discipline back: [data, code], Fatigue: [data, code] }
---
{% assign rules = site.data.rules.data %}{% assign st = site.data.stress.data %}
## Depth

Under water, stress builds and discipline drops faster the deeper you are.

<table class="data"><thead><tr><th class="n">Deeper than</th><th class="n">Speed</th></tr></thead><tbody>
{% for d in st.depths %}<tr><td class="n">{{ d.below }} m</td><td class="n">×{{ d.times }}</td></tr>
{% endfor %}</tbody></table>

At {{ st.depths[0].below }} m or less, being under water adds nothing.

## What else adds stress

These come on top of depth. The numbers compare them to sitting between {{ st.depths[0].below }} and {{ st.depths[1].below }} m.

<table class="data"><thead><tr><th>Cause</th><th class="n">Speed</th></tr></thead><tbody>
{% for c in st.causes %}<tr><td>{{ c.name }}</td><td class="n">×{{ c.times }}</td></tr>
{% endfor %}</tbody></table>

Each depth charge that goes off within {{ rules.charge_stress_m }} m adds {{ rules.charge_stress_percent }}% at once.

## Discipline

The lower discipline is, the faster stress builds.

<table class="data"><thead><tr><th class="n">Discipline</th><th class="n">Stress builds</th></tr></thead><tbody>
{% for d in st.discipline %}<tr><td class="n">{{ d.percent }}%</td><td class="n">×{{ d.times }}</td></tr>
{% endfor %}</tbody></table>

Hunger puts a cap on how high discipline can be.

## At 100% stress

One sailor panics, picked at random, and stress goes back to {{ rules.stress_reset_percent }}%. With a {{ "supporter" | ref: "crew" }} on board the first time in each assignment has no effect.

## Getting discipline back

- {{ "champagne" | ref: "supplies" }} gives {{ rules.champagne_discipline }}%.
- Making a sailor clean the toilets as punishment gives {{ rules.toilet_percent }}%, and an arrest gives {{ rules.arrest_percent }}%.
- Playing cards helps, more so with {{ "leader-personal-skills" | ref: "crew" }}.
- An officer with {{ "cook" | ref: "crew" }} can work in the galley.
- Some [holidays](/crew/holidays/) add discipline.

## Fatigue

Fatigue starts to build {{ rules.rested_days }} days after a holiday, or {{ rules.rested_days_dynamic }} on Dynamic travel, and grows a little each day.
