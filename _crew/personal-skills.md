---
title: "Personal Skills"
data_id: "leader-personal-skills"
sources: {"Lead": ["text", "code"], "All": ["data", "code"]}
---
{% assign rules = site.data.rules.data %}{% assign fx = site.data.station_rules.data %}
The skill has three separate effects, on card games, on stress and on conversations.

## Playing cards

When the officer plays cards with the crew at the [table](/stations/table/), discipline rises {{ rules.cards_speed }} times as fast.

## At the command station

An officer with this skill at the [command station](/stations/command-station/) slows the growth of stress. Every sailor assigned to the officer adds to the effect.

<table class="data"><thead><tr><th class="n">Sailors with the officer</th><th class="n">Stress builds slower by</th></tr></thead><tbody>{% for i in (0..3) %}<tr><td class="n">{{ i }}</td><td class="n">{{ rules.personal_sailor_percent | times: i | plus: rules.personal_stress_percent }}%</td></tr>{% endfor %}</tbody></table>

Three sailors need the {{ "management" | ref: "crew" }} skill.

## Persuading captains

When a neutral freighter is inspected, the boarding team can put pressure on its captain. The skill raises the chance that a captain who is hiding something tells the truth. Weapons carried by the team raise it as well.

<table class="data"><thead><tr><th>Boarding team</th><th class="n">Chance to hear the truth</th></tr></thead><tbody><tr><td>Neither</td><td class="n">{{ rules.persuade.Normal }}%</td></tr><tr><td>Armed</td><td class="n">{{ rules.persuade.Armed }}%</td></tr><tr><td>With this skill</td><td class="n">{{ rules.persuade.PersonalSkills }}%</td></tr><tr><td>Armed and with this skill</td><td class="n">{{ rules.persuade.Armed_PersonalSkills }}%</td></tr></tbody></table>

The visit to a merchant ship is described on [Inspecting ships](/how-it-works/inspecting-ships/).
