---
title: "Patrol"
data_id: "patrol"
order: 1
names: ["mission"]
---
Go to a map square and cover a distance inside it. This is what you get when nothing else comes up.

## How far

Only distance inside the area counts.

<table class="data"><thead><tr><th></th><th class="n">Easy</th><th class="n">Medium</th><th class="n">Hard</th></tr></thead><tbody>
{% for p in site.data.patrols.data %}{% if p.name contains "Distance" %}<tr><td>{{ p.name }}</td>{% for v in p.values %}<td class="n">{{ v | num }} {% if p.name contains "Distance" %}km{% else %}GRT{% endif %}</td>{% endfor %}</tr>
{% endif %}{% endfor %}</tbody></table>
