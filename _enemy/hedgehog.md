---
title: Hedgehog
data_ids: [hedgehog-launcher, hedgehog-projectile]
names: [mortar, forward thrower]
description: "The Hedgehog in UBOAT: bombs per salvo, reload, blast radius, when it arrives and which ships can carry it."
sources: { Stats: [data, code], When it arrives: [data], Ships that can carry it: [data] }
---
{% assign rules = site.data.rules.data %}{% assign h = "hedgehog-projectile" | find_row: "enemy" %}
## Stats

<table class="data"><tbody><tr><td>Bombs in a salvo</td><td class="n">{{ rules.hedgehog_bombs }}</td></tr><tr><td>Reload</td><td class="n">{{ rules.hedgehog_reload }} seconds</td></tr><tr><td>Damage per bomb</td><td class="n">{{ h.damage }}</td></tr><tr><td>Blast radius</td><td class="n">{{ h.blast | num }} m</td></tr></tbody></table>

## When it arrives

{% include issued.html kinds="Hedgehog" %}

## Ships that can carry it

<ul>{% for s in site.data.ships.data %}{% if s.in_traffic %}{% for u in s.upgrades %}{% if u.slot == "Hedgehog Launcher" %}<li>{{ s.id | ref: "ships" }}</li>{% break %}{% endif %}{% endfor %}{% endif %}{% endfor %}</ul>
