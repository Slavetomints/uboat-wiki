---
title: Sonar and hydrophones
overview: true
names: [ASDIC, Asdic, ping]
description: "Enemy sonar and hydrophones in UBOAT: range of every set, who gets it, from when and which ships carry it."
sources: { All: [data], Difficulty and weather: [data, code] }
---
**Sonar** and **hydrophones** are how escorts find a U-boat that is under water. A hydrophone only listens, and hears the noise that the boat makes. Sonar, which the British called ASDIC, sends out a sound of its own and picks up the echo, so it can find a boat that is silent. Most enemy sets do both, and the hydrophone reaches further than the sonar.

## Range

The table gives the distance each set can reach before difficulty, weather and noise are counted. The [Being found calculator](/calculators/being-found/) adds those.

<div class="scroll"><table class="data"><thead><tr><th>Set</th><th class="n">Sonar</th><th class="n">Hydrophone</th></tr></thead><tbody>
{% for r in site.data.enemy_tech.data %}{% if r.kind == "Sonar" %}<tr id="{{ r.id }}"><td>{{ r.id | ref: "enemy" }}</td><td class="n">{% if r.sonar_range %}{{ r.sonar_range | num }} m{% endif %}</td><td class="n">{% if r.hydrophone_range %}{{ r.hydrophone_range | num }} m{% endif %}</td></tr>
{% endif %}{% endfor %}</tbody></table></div>

## Difficulty and weather

The setting {{ "ai-difficulty" | ref: "settings" }} multiplies the range of sonar and hydrophones alike.

{% include difficulty.html id="enemies" title="Enemies" only="Hydrophone Range" %}

A rough sea makes both less reliable. An escort that is not alarmed yet is less likely to notice the boat at any distance. The rules for both, and the ways to hide from sonar, are on [Being found](/how-it-works/being-found/).

## When it arrives

New sets are issued to each country at a set date. From then on, ships of that country can carry them.

{% include issued.html kinds="Sonar" %}

## Ships that come with one

These ships have a set from the start. Others get one as an upgrade during the war, which is shown on the page of each ship.

<div class="scroll"><table class="data"><thead><tr><th>Set</th><th>Ships</th></tr></thead><tbody>
{% for r in site.data.enemy_tech.data %}{% if r.kind == "Sonar" and r.fitted_on.size > 0 %}<tr><td>{{ r.id | ref: "enemy" }}</td><td>{{ r.fitted_on | refs: "ships" }}</td></tr>
{% endif %}{% endfor %}</tbody></table></div>
