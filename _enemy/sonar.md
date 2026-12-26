---
title: Sonar and hydrophones
data_ids: [basic-hydrophone, type-112-asdic, type-121-asdic, type-127-asdic, type-128-asdic, type-144-asdic, type-147-asdic]
names: [ASDIC, Asdic, ping]
description: "Enemy sonar and hydrophones in UBOAT: range of every set, who gets it, from when and which ships carry it."
sources: { All: [data], Difficulty and weather: [data, code] }
---
## Range

<div class="scroll"><table class="data"><thead><tr><th>Set</th><th class="n">Sonar</th><th class="n">Hydrophone</th></tr></thead><tbody>
{% for r in site.data.enemy_tech.data %}{% if r.kind == "Sonar" %}<tr id="{{ r.id }}"><td>{{ r.name }}</td><td class="n">{% if r.sonar_range %}{{ r.sonar_range | num }} m{% endif %}</td><td class="n">{% if r.hydrophone_range %}{{ r.hydrophone_range | num }} m{% endif %}</td></tr>
{% endif %}{% endfor %}</tbody></table></div>

## Difficulty and weather

{% include difficulty.html id="enemies" title="Enemies" only="Hydrophone Range" %}

Rough seas and an escort that is not alarmed yet both shorten the range, as on [Being found](/how-it-works/being-found/).

## When it arrives

{% include issued.html kinds="Sonar" %}

## Ships that come with one

<div class="scroll"><table class="data"><thead><tr><th>Set</th><th>Ships</th></tr></thead><tbody>
{% for r in site.data.enemy_tech.data %}{% if r.kind == "Sonar" and r.fitted_on.size > 0 %}<tr><td>{{ r.name }}</td><td>{{ r.fitted_on | refs: "ships" }}</td></tr>
{% endif %}{% endfor %}</tbody></table></div>
