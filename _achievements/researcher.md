---
title: "Researcher"
data_id: "researcher"
group: "Headquarters"
names: ["all research"]
---
{% assign n = page.data_id | find_row: "achievements" %}{% assign n = n.needs %}The campaign has to begin before {{ n.before | day }}, and every project in the table below has to be finished in it. A campaign with a later start can never earn the achievement.

## Projects that count

<div class="scroll"><table class="data"><thead><tr><th>Project</th><th class="n">Days</th><th class="n">Reputation</th><th class="n">Date</th></tr></thead><tbody>
{% for i in n.projects %}{% assign p = i | find_row: "projects" %}<tr><td>{{ i | ref: "projects" }}</td><td class="n">{{ p.days }}</td><td class="n">{{ p.reputation }}</td><td class="n">{{ p.date | day }}</td></tr>
{% endfor %}</tbody></table></div>

Projects for torpedoes are not needed. The dates and the cost of a whole plan are worked out by the [Research planner](/calculators/research-planner/).
