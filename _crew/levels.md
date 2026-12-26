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

Every medal has its own page, and [Medals](/medals/) shows where the points come from.

<ul class="names">{% for m in site.data.medals.data %}<li>{{ m.id | ref: "medals" }}</li>{% endfor %}</ul>
