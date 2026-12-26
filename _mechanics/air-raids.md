---
title: Air raids
names: [bombing, port raid]
description: "Air raids on ports in UBOAT: the chance for every port by day and at night."
sources: { All: [data, code] }
---
{% assign rules = site.data.rules.data %}
Each time you come into port the game may plan one raid, for when you get ready to leave or just after you cast off. It never happens on your first assignment.

## Chance by port

<table class="data"><thead><tr><th>Port</th><th class="n">By day</th><th class="n">At night</th></tr></thead><tbody>
{% assign raided = site.data.ports.data | sort: "raid" | reverse %}{% for r in raided %}{% if r.raid > 0 %}<tr><td>{{ r.id | ref: "ports" }}</td><td class="n">{{ r.raid | times: 100 | round }}%</td><td class="n">{{ r.raid | times: rules.raid_night | times: 100 | round: 1 | num }}%</td></tr>
{% endif %}{% endfor %}</tbody></table>

Fog or rain stops a raid. Other ports have none.
