---
title: Radar and detectors
names: [radar detector, wavelength, FuMB, warning]
description: "Which UBOAT radar detector hears which enemy radar, and from when each radar is around."
sources: { All: [data, code] }
---
A detector hears a radar when the radar's wavelength is as long as the detector's shortest one, or longer.

## Who hears what

<div class="scroll"><table class="data"><thead><tr><th>Radar</th><th class="n">Wavelength</th>{% for d in site.data.gear.data %}{% if d.kind == "Radar detectors" %}<th>{{ d.id | ref: "upgrades" }}</th>{% endif %}{% endfor %}</tr></thead><tbody>
{% for r in site.data.enemy_tech.data %}{% if r.wavelength_cm %}<tr><td>{{ r.id | ref: "enemy" }}</td><td class="n">{{ r.wavelength_cm | num }} cm</td>{% for d in site.data.gear.data %}{% if d.kind == "Radar detectors" %}<td>{% if r.heard_by contains d.id %}Yes{% else %}No{% endif %}</td>{% endif %}{% endfor %}</tr>
{% endif %}{% endfor %}</tbody></table></div>

## What radar can see

A radar only sees things bigger than its wavelength. A raised snorkel or periscope counts as {{ site.data.rules.data.mast_cm }} cm, so only these radars can pick one up while the rest of the boat is under water.

<ul>{% for r in site.data.enemy_tech.data %}{% if r.wavelength_cm and r.wavelength_cm <= site.data.rules.data.mast_cm %}<li>{{ r.id | ref: "enemy" }}, {{ r.wavelength_cm | num }} cm</li>{% endif %}{% endfor %}</ul>

On the surface every radar can see the boat.

Your own radar detector stops working once the conning tower goes under.

## When each radar arrives

{% include issued.html kinds="Ship radar,Aircraft radar" %}
