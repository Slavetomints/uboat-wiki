---
title: Experience and levels
names: [XP, level up, skill points, officer levels, training]
description: "Experience in UBOAT: the XP needed for every officer level and everything that gives it."
sources: { Lead: [text, data], Levels: [data], Actions: [data, code], Assignments: [data, code], Other sources: [data, code, text] }
---
{% assign w = site.data.crew_care.data %}{% assign rules = site.data.rules.data %}
**Experience**, or XP, is what officers collect to reach higher levels. Each level after the first gives a skill point for a [new skill](/crew/) and makes the officer harder to kill.

## Levels

<table class="data"><thead><tr><th class="n">Level</th><th class="n">XP needed</th><th class="n">Skill points</th><th class="n">Health</th></tr></thead><tbody>
{% for l in site.data.levels.data %}{% if l.level > 0 %}<tr><td class="n">{{ l.level }}</td><td class="n">{{ l.xp | num }}</td><td class="n">{{ l.level | minus: 1 }}</td><td class="n">{{ l.health }}</td></tr>{% endif %}{% endfor %}</tbody></table>

Advanced skills open at level {{ rules.advanced_skill_level }}.

## Actions

The officer who does the work gets the XP. For a torpedo hit, everyone who took part in the attack gets it.

<table class="data"><thead><tr><th>Action</th><th class="n">XP</th></tr></thead><tbody>
{% for x in w.xp %}<tr><td>{{ x.what }}</td><td class="n">{{ x.xp }}</td></tr>
{% endfor %}</tbody></table>

The values are for Realistic, the default {{ "travel-system" | ref: "settings", "travel system" }}.

## Assignments

The whole crew gets XP when an assignment is completed. Longer and harder assignments give more, and the amount is on the page of each [assignment](/assignments/).

## Other sources

- Some [holidays](/crew/holidays/) add a share of the XP that each officer earned on the last patrol.
- The random event {{ "personal-message" | ref: "random_events" }} gives the crew member 50 XP.
- Some choices in [random events](/random-events/) cost or give XP.
