---
title: "Extra tonnage goal"
data_id: "patrol-extra-tonnage-goal"
order: 2
names: ["mission"]
---
{% assign g = site.data.walk.data.asg %}{% assign a = page.data_id | find_row: "assignments" %}{% assign rules = site.data.rules.data %}
The **extra tonnage goal** is a second goal that some {{ "patrol" | ref: "assignments", "patrols" }} have in <i>UBOAT</i>. It asks for a certain tonnage of enemy merchant ships to be sunk. The goal is optional, and the patrol can be completed without it.

## Tonnage

<table class="data"><thead><tr><th></th><th class="n">Easy</th><th class="n">Medium</th><th class="n">Hard</th></tr></thead><tbody>
{% for p in site.data.patrols.data %}{% if p.name contains "tonnage" %}<tr><td>{{ p.name }}</td>{% for v in p.values %}<td class="n">{{ v | num }} GRT</td>{% endfor %}</tr>
{% endif %}{% endfor %}</tbody></table>

## Reward

A boat that reaches the goal is rewarded on top of the pay for the patrol. The reward is the reputation in the table below {{ rules.patrol_reputation_percent }}% of the time, and a new officer the rest of the time.
