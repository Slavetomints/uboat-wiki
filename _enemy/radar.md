---
title: Radar
overview: true
names: [ASV, Type 271]
description: "Enemy ship and aircraft radar in UBOAT: range, wavelength, dates and which detector hears it."
sources: { All: [data], Which detector hears it: [data, code], Difficulty: [data, code] }
---
**Radar** lets enemy ships and aircraft find a U-boat on the surface at night and through cloud, when lookouts see little. Each radar has a range and a wavelength. The wavelength decides two things: which [radar detectors](/how-it-works/radar-warning/) can warn the boat, and whether the radar can pick up something as small as a periscope or a snorkel.

## Which detector hears it

The last column names the detectors that hear the radar. A radar with a shorter wavelength needs a later detector.

<div class="scroll"><table class="data"><thead><tr><th>Radar</th><th>Carried by</th><th class="n">Range</th><th class="n">Wavelength</th><th>Detectors</th></tr></thead><tbody>
{% for r in site.data.enemy_tech.data %}{% if r.wavelength_cm %}<tr id="{{ r.id }}"><td>{{ r.id | ref: "enemy" }}</td><td>{% if r.kind == "Ship radar" %}Ships{% else %}Aircraft{% endif %}</td><td class="n">{{ r.radar_range | divided_by: 1000.0 | num }} km</td><td class="n">{{ r.wavelength_cm | num }} cm</td><td>{{ r.heard_by | refs: "upgrades" }}</td></tr>
{% endif %}{% endfor %}</tbody></table></div>

## When it arrives

Every country has its own dates.

{% include issued.html kinds="Ship radar,Aircraft radar" %}

## Difficulty

The setting {{ "ai-difficulty" | ref: "settings" }} multiplies the range of every radar.

{% include difficulty.html id="enemies" title="Enemies" only="Radar Range" %}

Rain and fog shorten the range as well, by the amounts on [Being found](/how-it-works/being-found/#weather).
