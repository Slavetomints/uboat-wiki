---
title: "Researcher"
data_id: "researcher"
group: "Headquarters"
names: ["all research"]
---
{% assign n = page.data_id | find_row: "achievements" %}{% assign n = n.needs %}Start a campaign before {{ n.before | day }} and finish every project below. Later starts never count.

## Projects that count

<div class="scroll"><table class="data"><thead><tr><th>Project</th><th class="n">Days</th><th class="n">Reputation</th><th class="n">Date</th></tr></thead><tbody>
{% for i in n.projects %}{% assign p = i | find_row: "projects" %}<tr><td>{{ i | ref: "projects" }}</td><td class="n">{{ p.days }}</td><td class="n">{{ p.reputation }}</td><td class="n">{{ p.date | day }}</td></tr>
{% endfor %}</tbody></table></div>

Torpedo projects are not checked. The [Research planner](/calculators/research-planner/) works out dates and cost.
