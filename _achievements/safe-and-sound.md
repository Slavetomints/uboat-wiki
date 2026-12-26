---
title: "Safe and Sound"
data_id: "safe-and-sound"
group: "Headquarters"
names: ["submarine pens", "bunkers"]
---
{% assign n = page.data_id | find_row: "achievements" %}{% assign n = n.needs %}The campaign has to begin before {{ n.before | day }}, and every submarine pen in the table below has to be built in it. A campaign with a later start can never earn the achievement.

## Pens that count

<div class="scroll"><table class="data"><thead><tr><th>Project</th><th class="n">Days</th><th class="n">Reputation</th><th class="n">Can be picked from</th></tr></thead><tbody>
{% for i in n.projects %}{% assign p = i | find_row: "projects" %}<tr><td>{{ i | ref: "projects" }}</td><td class="n">{{ p.days }}</td><td class="n">{{ p.reputation }}</td><td class="n">{% if p.opens %}{{ p.opens | day }}{% else %}The start{% endif %}</td></tr>
{% endfor %}</tbody></table></div>
