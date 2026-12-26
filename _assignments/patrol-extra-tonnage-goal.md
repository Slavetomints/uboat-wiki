---
title: "Extra tonnage goal"
data_id: "patrol-extra-tonnage-goal"
order: 2
names: ["mission"]
---
{% assign rules = site.data.rules.data %}Some {{ "patrol" | ref: "assignments", "patrols" }} have a second goal: sink enough merchant tonnage. It is optional and pays on top.

## How much

<table class="data"><thead><tr><th></th><th class="n">Easy</th><th class="n">Medium</th><th class="n">Hard</th></tr></thead><tbody>
{% for p in site.data.patrols.data %}{% if p.name contains "tonnage" %}<tr><td>{{ p.name }}</td>{% for v in p.values %}<td class="n">{{ v | num }} {% if p.name contains "Distance" %}km{% else %}GRT{% endif %}</td>{% endfor %}</tr>
{% endif %}{% endfor %}</tbody></table>

## The reward

It gives the reputation {{ rules.patrol_reputation_percent }}% of the time and a new officer the rest of the time.
