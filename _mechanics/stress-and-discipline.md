---
title: Stress and discipline
names: [stress, discipline, morale, panic, fatigue]
description: "Stress and discipline in UBOAT: how fast stress builds by depth, what discipline does to it, what happens at 100% and how to get discipline back."
sources: { Depth: [code], What else adds stress: [data, code, sums], Discipline: [code, sums], At 100% stress: [data, code], Getting discipline back: [data, code], Fatigue: [data, code], Alarm: [code] }
---
{% assign rules = site.data.rules.data %}{% assign st = site.data.stress.data %}
**Stress** and **discipline** are the two values that show how well the crew holds up. Stress grows in danger and under water, and when it is full, somebody panics. Discipline is the resistance to it: the lower it is, the faster stress grows. Both are shown for the whole crew and not for each person.

## Depth

Under water, stress builds and discipline drops faster the deeper you are.

<table class="data"><thead><tr><th class="n">Deeper than</th><th class="n">Speed</th></tr></thead><tbody>
{% for d in st.depths %}<tr><td class="n">{{ d.below }} m</td><td class="n">×{{ d.times }}</td></tr>
{% endfor %}</tbody></table>

At {{ st.depths[0].below }} m or less, being under water adds nothing.

## What else adds stress

These causes come on top of depth. The numbers compare them to sitting between {{ st.depths[0].below }} and {{ st.depths[1].below }} m.

<table class="data"><thead><tr><th>Cause</th><th class="n">Speed</th></tr></thead><tbody>
{% for c in st.causes %}<tr><td>{{ c.name }}</td><td class="n">×{{ c.times }}</td></tr>
{% endfor %}</tbody></table>

Each depth charge that goes off within {{ rules.charge_stress_m }} m adds {{ rules.charge_stress_percent }}% at once.

## Discipline

The lower discipline is, the faster stress builds.

<table class="data"><thead><tr><th class="n">Discipline</th><th class="n">Stress builds</th></tr></thead><tbody>
{% for d in st.discipline %}<tr><td class="n">{{ d.percent }}%</td><td class="n">×{{ d.times }}</td></tr>
{% endfor %}</tbody></table>

Hunger puts a limit on how high discipline can be, so a boat without food cannot get it back to 100%.

## At 100% stress

When stress is full, one sailor picked at random panics, and stress goes back to {{ rules.stress_reset_percent }}%. With a {{ "supporter" | ref: "crew" }} on board the first time in each assignment has no effect.

## Getting discipline back

Discipline can be raised in these ways:

- {{ "champagne" | ref: "supplies" }} gives {{ rules.champagne_discipline }}%.
- Every torpedo of yours that hits gives {{ rules.hit_discipline }}%, and every enemy you sink gives {{ rules.sunk_discipline }}%.
- Making a sailor clean the toilets as punishment gives {{ rules.toilet_percent }}%, and an arrest gives {{ rules.arrest_percent }}%.
- Playing cards helps, more so with {{ "leader-personal-skills" | ref: "crew" }}.
- An officer with {{ "cook" | ref: "crew" }} can work in the galley.
- White cabin lights make it come back {{ rules.light_white_percent }}% faster. See [Cabin lights](/how-it-works/cabin-lights/).
- Some [holidays](/crew/holidays/) add discipline.

## Fatigue

A crew that has been at sea for long gets tired of it. Fatigue then lowers discipline, a little more with every day at sea. Days in port do not count. How long it takes before fatigue starts depends on the last [holiday](/crew/holidays/) of the crew.

{% assign rested = site.data.holidays.data | where_exp: "h", "h.rested_days > 0" %}<table class="data"><thead><tr><th>Last holiday</th><th class="n">Rested for</th></tr></thead><tbody>
<tr><td>None yet</td><td class="n">{{ rules.rested_days }} days, {{ rules.rested_days_dynamic }} on Dynamic travel</td></tr>
{% for h in rested %}<tr><td>{{ h.name }}</td><td class="n">{{ h.rested_days }} days</td></tr>
{% endfor %}<tr><td>Free leave in your home port</td><td class="n">0 days</td></tr></tbody></table>

## Alarm

While the alarm is on, the crew works {{ rules.alarm_work_percent }}% better. On Realistic travel they also tire and rest {{ rules.alarm_energy }} times as fast.
