---
title: "Safe and Sound"
data_id: "safe-and-sound"
group: "Headquarters"
names: ["submarine pens", "bunkers"]
---
{% assign n = page.data_id | find_row: "achievements" %}{% assign n = n.needs %}Start a campaign before {{ n.before | day }} and finish every pen below. Later starts never count.

## Pens that count

<div class="scroll"><table class="data"><thead><tr><th>Project</th><th class="n">Days</th><th class="n">Reputation</th><th class="n">Can be picked from</th></tr></thead><tbody>
{% for i in n.projects %}{% assign p = i | find_row: "projects" %}<tr><td>{{ i | ref: "projects" }}</td><td class="n">{{ p.days }}</td><td class="n">{{ p.reputation }}</td><td class="n">{% if p.opens %}{{ p.opens | day }}{% else %}The start{% endif %}</td></tr>
{% endfor %}</tbody></table></div>
