---
title: "Escort duty"
data_id: "escort-duty"
order: 3
names: ["mission"]
---
{% assign g = site.data.walk.data.asg %}{% assign a = page.data_id | find_row: "assignments" %}{% assign rules = site.data.rules.data %}
**Escort duty** is an assignment in <i>UBOAT</i> in which the boat protects a convoy of troopships on its way to a port. The convoy leaves as soon as the assignment is accepted, so a boat that still has to load supplies starts behind it.

## Course

Headquarters always knows where the convoy is and shows it on the map, which means the boat can follow it without staying in sight. Groups of enemy warships are sent after the convoy during the voyage, and they know its position as well.

If the boat has been next to the convoy for {{ g.escort_quiet_min }} minutes with no enemies around, headquarters may order it to keep a distance.

The assignment is complete when the convoy comes within {{ g.escort_done_km }} km of its port and is not under attack at that moment. It fails when the last troopship is lost.

## Enemy groups

The first group of warships is sent some time after the start, and others follow at random intervals. Both times are shorter on harder assignments.

<table class="data"><thead><tr><th>Assignment difficulty</th><th class="n">First group after</th><th class="n">Next groups every</th></tr></thead><tbody>{% assign hard = "Easy,Medium,Hard" | split: "," %}{% for h in hard %}{% assign i = forloop.index0 %}<tr><td>{{ h }}</td><td class="n">{{ g.escort_first[i] | join: " to " }} hours</td><td class="n">{{ g.escort_next[i] | join: " to " }} hours</td></tr>{% endfor %}</tbody></table>
