---
title: "Iron Fist"
data_id: "iron-fist"
sources: {"Lead": ["text", "code"], "All": ["data", "code"]}
---
{% assign rules = site.data.rules.data %}{% assign fx = site.data.station_rules.data %}
The skill has two effects. The officer can knock out a sailor who panics, which is quicker than calming the sailor down. The fight costs the officer a little health. The officer can also keep the crew quiet during a fight.

## At the command station

An officer with this skill at the [command station](/stations/command-station/) lowers the noise that the crew makes and the noise of loading torpedoes. The noise of the engines is not affected. Every sailor assigned to the officer adds to the effect.

<table class="data"><thead><tr><th class="n">Sailors with the officer</th><th class="n">Crew noise drops by</th></tr></thead><tbody>{% for i in (0..3) %}<tr><td class="n">{{ i }}</td><td class="n">{{ rules.fist_sailor_percent | times: i | plus: rules.fist_noise_percent }}%</td></tr>{% endfor %}</tbody></table>

Three sailors need the {{ "management" | ref: "crew" }} skill. How noise gives the boat away is on [Being found](/how-it-works/being-found/).
