---
title: Officer levels and medals
layout: plain
names: [XP, experience, rank, medals, Iron Cross]
description: "XP, health and skill points for every officer level in UBOAT, and the points every medal takes."
sources: { Levels: [data, code], Medals: [data, code] }
---
## Levels

<table class="data"><thead><tr><th class="n">Level</th><th class="n">XP needed</th><th class="n">Health</th><th class="n">Skill points so far</th></tr></thead><tbody>
{% for l in site.data.levels.data %}<tr><td class="n">{{ l.level }}</td><td class="n">{{ l.xp | num }}</td><td class="n">{{ l.health }}</td><td class="n">{% if l.level > 0 %}{{ l.level | minus: 1 }}{% else %}0{% endif %}</td></tr>
{% endfor %}</tbody></table>

## Medals

Iron Cross points come from finished assignments, sunk ships and aircraft shot down. Each ship's page says how many it gives. Every finished assignment gives each officer 1 War Badge point.

<div class="scroll"><table class="data"><thead><tr><th>Medal</th><th>Points</th><th class="n">Needed</th></tr></thead><tbody>
{% for m in site.data.medals.data %}<tr id="{{ m.id }}"><td>{{ m.name }}</td><td>{{ m.points | replace: "Iron Cross Non Combatant", "Iron Cross, non-combatant" }}</td><td class="n">{{ m.amount | num }}</td></tr>
{% endfor %}</tbody></table></div>
