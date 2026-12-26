---
title: "Iron Fist"
data_id: "iron-fist"
sources: {"Lead": ["text", "code"], "All": ["data", "code"]}
---
{% assign rules = site.data.rules.data %}
## At the command station

<table class="data"><thead><tr><th class="n">Sailors with the officer</th><th class="n">Crew noise drops by</th></tr></thead><tbody>{% for i in (0..3) %}<tr><td class="n">{{ i }}</td><td class="n">{{ rules.fist_sailor_percent | times: i | plus: rules.fist_noise_percent }}%</td></tr>{% endfor %}</tbody></table>

Three sailors need the {{ "management" | ref: "crew" }} skill.
