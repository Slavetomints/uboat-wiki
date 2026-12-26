---
title: "Personal Skills"
data_id: "leader-personal-skills"
sources: {"Lead": ["text", "code"], "All": ["data", "code"]}
---
{% assign rules = site.data.rules.data %}
Cards raise discipline {{ rules.cards_speed }} times as fast.

## At the command station

<table class="data"><thead><tr><th class="n">Sailors with the officer</th><th class="n">Stress builds slower by</th></tr></thead><tbody>{% for i in (0..3) %}<tr><td class="n">{{ i }}</td><td class="n">{{ rules.personal_sailor_percent | times: i | plus: rules.personal_stress_percent }}%</td></tr>{% endfor %}</tbody></table>

Three sailors need the {{ "management" | ref: "crew" }} skill.
