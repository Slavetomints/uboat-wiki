---
title: Holidays
layout: plain
names: [vacation, rest, Eagle's Nest]
description: "Every crew holiday in UBOAT: price, days, where it can be started and what it gives."
sources: { All: [data, code] }
---
{% assign rules = site.data.rules.data %}
## Where to go

<div class="scroll"><table class="data"><thead><tr><th>Holiday</th><th class="n">Days</th><th class="n">Cost</th><th>From</th><th>What it gives</th></tr></thead><tbody>
{% for h in site.data.holidays.data %}<tr id="{{ h.id }}"><td>{{ h.name }}</td><td class="n">{{ h.days }}</td><td class="n">{% if h.price == 0 %}Free{% else %}<span class="cash">{{ h.price | num }}</span>{% endif %}</td><td>{% if h.ports.size > 0 %}{{ h.ports | refs: "ports" }}{% else %}Any home port{% endif %}</td><td>{% capture g %}{% if h.rested_days > 0 %}No fatigue for {{ h.rested_days }} days,{% endif %}{% if h.discipline > 0 %}Discipline keeps rising,{% endif %}{% if h.fatigue_percent < 0 %}Officers tire {{ h.fatigue_percent | abs }}% slower,{% endif %}{% if h.xp_percent > 0 %}{{ h.xp_percent }}% more XP,{% endif %}{% if h.project_speed_percent > 0 %}projects {{ h.project_speed_percent }}% faster,{% endif %}{% endcapture %}{% assign g = g | split: "," %}{{ g | join: ", " }}</td></tr>
{% endfor %}</tbody></table></div>

## How it works

- Every holiday brings officers back to 100% energy.
- The XP is a share of what each officer earned on the last patrol.
- Faster projects only last as long as the holiday.
- Discipline and slower tiring go on for {{ rules.holiday_lasts }} days after it.

## Unlocking and saving

The Eagle's Nest needs the Ace perk, from {{ "battle-of-the-atlantic-i" | ref: "objectives" }}. Ace also makes every holiday cheaper.
