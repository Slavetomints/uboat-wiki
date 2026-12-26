---
title: Radar and detectors
names: [radar detector, wavelength, FuMB, warning]
description: "Which UBOAT radar detector hears which enemy radar, and from when each radar is around."
sources: { All: [data, code] }
---
**Radar detectors** warn a U-boat on the surface that an enemy radar is searching nearby. Which radars a detector hears depends on their wavelength. Each detector has a shortest wavelength it can pick up, and it hears every radar with that wavelength or a longer one. The enemy moves to shorter wavelengths during the war, so older detectors stop being of use against new radars.

## Who hears what

The detector is worked from the [listening room](/stations/listening-room/). It cannot be used with the conning tower under water.

<div class="scroll"><table class="data"><thead><tr><th>Radar</th><th class="n">Wavelength</th>{% for d in site.data.gear.data %}{% if d.kind == "Radar detectors" %}<th>{{ d.id | ref: "upgrades" }}</th>{% endif %}{% endfor %}</tr></thead><tbody>
{% for r in site.data.enemy_tech.data %}{% if r.wavelength_cm %}<tr><td>{{ r.id | ref: "enemy" }}</td><td class="n">{{ r.wavelength_cm | num }} cm</td>{% for d in site.data.gear.data %}{% if d.kind == "Radar detectors" %}<td>{% if r.heard_by contains d.id %}Yes{% else %}No{% endif %}</td>{% endif %}{% endfor %}</tr>
{% endif %}{% endfor %}</tbody></table></div>

## What radar can see

A radar only sees things bigger than its wavelength. A raised snorkel or periscope counts as {{ site.data.rules.data.mast_cm }} cm. While the rest of the boat is under water, only radars with a wavelength that short can pick it up:

<ul>{% for r in site.data.enemy_tech.data %}{% if r.wavelength_cm and r.wavelength_cm <= site.data.rules.data.mast_cm %}<li>{{ r.id | ref: "enemy" }}, {{ r.wavelength_cm | num }} cm</li>{% endif %}{% endfor %}</ul>

On the surface every radar can see the boat. The {{ "anti-radar-coated-snorkel" | ref: "upgrades" }} makes a raised snorkel harder to find.

## When each radar arrives

Each country gets its radars at its own dates.

{% include issued.html kinds="Ship radar,Aircraft radar" %}
