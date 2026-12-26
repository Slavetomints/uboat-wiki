---
title: Radar
data_ids: [basic-radar, type-271-radar, asv-mark-ii, asv-mark-iii, asv-mark-vii]
names: [ASV, Type 271]
description: "Enemy ship and aircraft radar in UBOAT: range, wavelength, dates and which detector hears it."
sources: { All: [data], Which detector hears it: [data, code], Difficulty: [data, code] }
---
## Which detector hears it

<div class="scroll"><table class="data"><thead><tr><th>Radar</th><th>Carried by</th><th class="n">Range</th><th class="n">Wavelength</th><th>Detectors</th></tr></thead><tbody>
{% for r in site.data.enemy_tech.data %}{% if r.wavelength_cm %}<tr id="{{ r.id }}"><td>{{ r.name }}</td><td>{% if r.kind == "Ship radar" %}Ships{% else %}Aircraft{% endif %}</td><td class="n">{{ r.radar_range | divided_by: 1000.0 | num }} km</td><td class="n">{{ r.wavelength_cm | num }} cm</td><td>{{ r.heard_by | refs: "upgrades" }}</td></tr>
{% endif %}{% endfor %}</tbody></table></div>

## When it arrives

{% include issued.html kinds="Ship radar,Aircraft radar" %}

## Difficulty

{% include difficulty.html id="enemies" title="Enemies" only="Radar Range" %}

Rain and fog shorten it.
