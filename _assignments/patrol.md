---
title: "Patrol"
data_id: "patrol"
order: 1
names: ["mission"]
---
{% assign g = site.data.walk.data.asg %}{% assign a = page.data_id | find_row: "assignments" %}{% assign rules = site.data.rules.data %}
**Patrol** is an assignment in <i>UBOAT</i> in which the boat sails to a square on the map and covers a set distance inside it. It is the most common assignment. Headquarters gives it whenever no other kind comes up.

## Course

The patrol area is marked on the map. Only the distance sailed inside the area counts, so the way there and back adds nothing. The assignment is complete once the distance is covered, whether or not the boat has met any ships. Ships that are sunk on the way still pay their own reward.

Some patrols have a second goal, which is described on {{ "patrol-extra-tonnage-goal" | ref: "assignments" }}.

## Distance

The distance depends on the difficulty of the assignment.

<table class="data"><thead><tr><th></th><th class="n">Easy</th><th class="n">Medium</th><th class="n">Hard</th></tr></thead><tbody>
{% for p in site.data.patrols.data %}{% if p.name contains "Distance" %}<tr><td>{{ p.name }}</td>{% for v in p.values %}<td class="n">{{ v | num }} km</td>{% endfor %}</tr>
{% endif %}{% endfor %}</tbody></table>
