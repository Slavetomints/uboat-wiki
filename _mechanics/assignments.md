---
title: Assignments
names: [missions, patrol, patrol distance, pay]
description: "What every kind of assignment pays in UBOAT, how far a patrol has to go and what the extra tonnage goal is worth."
sources: { All: [data, code] }
---
{% assign rules = site.data.rules.data %}
Easy, medium and hard here belong to the assignment, not to your difficulty settings. Each one is picked at random, with the same chance.

## Pay

<div class="scroll"><table class="data"><thead><tr><th>Assignment</th><th>Difficulty</th><th class="n">Budget</th><th class="n">Reputation</th><th class="n">XP</th></tr></thead><tbody>
{% assign hard = "Easy,Medium,Hard" | split: "," %}{% for a in site.data.assignments.data %}{% for h in hard %}{% assign i = forloop.index0 %}<tr>{% if i == 0 %}<td rowspan="3">{{ a.name }}</td>{% endif %}<td>{{ h }}</td><td class="n"><span class="cash">{{ a.budget[i] | num }}</span></td><td class="n">{% if a.reputation[i] > 0 %}{{ a.reputation[i] }}{% endif %}</td><td class="n">{% if a.xp %}{{ a.xp[i] }}{% endif %}</td></tr>
{% endfor %}{% endfor %}</tbody></table></div>

The extra tonnage goal pays on top of the patrol. It gives the reputation {{ rules.patrol_reputation_percent }}% of the time and a new officer the rest of the time.

## Patrols

A patrol is done when you have covered the distance inside its area.

<div class="scroll"><table class="data"><thead><tr><th></th><th class="n">Easy</th><th class="n">Medium</th><th class="n">Hard</th></tr></thead><tbody>
{% for p in site.data.patrols.data %}<tr><td>{{ p.name }}</td>{% for v in p.values %}<td class="n">{{ v | num }} {% if p.name contains "Distance" %}km{% else %}GRT{% endif %}</td>{% endfor %}</tr>
{% endfor %}</tbody></table></div>

## Survivors

Picking up a survivor pays {{ rules.survivor_reward }}. A captain, engineer or pilot pays {{ rules.survivor_vip_reward }}.

## Campaign objectives

Longer goals with their own rewards are on [Campaign objectives](/objectives/).
