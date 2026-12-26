---
title: "Mechanic"
data_id: "thrifty"
names: ["Thrifty"]
sources: {"Lead": ["text", "code"], "All": ["data", "code"]}
---
{% assign rules = site.data.rules.data %}
A major repair that used up a replacement part gives scrap back. A {{ "salvager" | ref: "crew" }} turns scrap into new parts.

## At the command station

<table class="data"><thead><tr><th class="n">Sailors with the officer</th><th class="n">Less damage to equipment, Mechanic</th><th class="n">Other engineers and radiomen</th></tr></thead><tbody>{% for i in (0..2) %}<tr><td class="n">{{ i }}</td><td class="n">{{ rules.thrifty_percent | times: i }}%</td><td class="n">{{ rules.engineer_percent | times: i }}%</td></tr>{% endfor %}</tbody></table>
