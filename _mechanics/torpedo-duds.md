---
title: Torpedo duds
names: [dud, misfire, impact angle, pistol]
description: "Torpedo duds in UBOAT: the chance for every torpedo and impact angle on Basic, Semi-realistic and Realistic flaws, with and without maintenance."
sources: { Lead: [text, code], Dud chances: [data, code, sums], Good and bad angles: [data, code], Maintenance: [data, code, text], Magnetic setting: [data, code] }
---
{% assign rules = site.data.rules.data %}
The Torpedo flaws setting decides how torpedoes on the impact setting fail. Balanced uses Semi-realistic.

## Dud chances

{% assign shown = "" %}<div class="scroll"><table class="data"><thead><tr><th rowspan="2">Torpedo</th><th colspan="2">Semi-realistic, good angle</th><th colspan="2">Semi-realistic, bad angle</th><th colspan="2">Basic, any angle</th></tr><tr><th class="n">Not maintained</th><th class="n">Maintained</th><th class="n">Not maintained</th><th class="n">Maintained</th><th class="n">Not maintained</th><th class="n">Maintained</th></tr></thead><tbody>
{% assign models = "T1,T2,T3,T5" | split: "," %}{% for m in models %}{% assign t = site.data.torpedoes.data | where: "model", m | first %}<tr><td>{% assign mp = site.torpedoes | where: "model", m | first %}<a href="{{ mp.url | relative_url }}">{{ m }}</a></td>{% assign d = t.duds %}<td class="n">{{ d.semi_good[0] }}%</td><td class="n">{{ d.semi_good[1] }}%</td><td class="n">{{ d.semi_bad[0] }}%</td><td class="n">{{ d.semi_bad[1] }}%</td><td class="n">{{ d.simple[0] }}%</td><td class="n">{{ d.simple[1] }}%</td></tr>
{% endfor %}</tbody></table></div>

On Realistic a good angle is the same as Semi-realistic without maintenance, and a bad angle is always a dud. Maintenance does not lower the good angle chance there.

## Good and bad angles

The angle is measured from a square hit, so 0° is straight into the side. It depends on the pistol.

<div class="scroll"><table class="data"><thead><tr><th>Torpedo</th><th class="n">Always good up to</th><th class="n">Always bad from</th></tr></thead><tbody>
{% for t in site.data.torpedoes.data %}{% unless t.prototype %}<tr><td>{{ t.id | ref: "torpedoes" }}</td><td class="n">{{ t.contact_always | num }}°</td><td class="n">{{ t.contact_never | num }}°</td></tr>
{% endunless %}{% endfor %}</tbody></table></div>

Between the two, each torpedo gets its own random limit when it is fired. Maintenance moves that limit towards the high end.

## Maintenance

An officer maintains a torpedo in its tube, and it wears off. The {{ "thorough" | ref: "crew" }} skill makes it last {{ rules.thorough_time }} times as long.

<table class="data"><thead><tr><th>Torpedo</th><th class="n">Stays maintained</th><th class="n">With Thorough</th></tr></thead><tbody>
{% for m in models %}{% assign t = site.data.torpedoes.data | where: "model", m | first %}<tr><td>{% assign mp = site.torpedoes | where: "model", m | first %}<a href="{{ mp.url | relative_url }}">{{ m }}</a></td><td class="n">{{ t.maintained_minutes }} minutes</td><td class="n">{{ t.maintained_minutes | times: rules.thorough_time | round }} minutes</td></tr>
{% endfor %}</tbody></table>

## Magnetic setting

Angle does not matter on the magnetic setting. A torpedo can go off too early instead, or fail under the ship. The chances for each version are on its torpedo page.

## See also

- [G7a torpedo (T1)](/torpedoes/g7a-t1/#duds-and-early-explosions)
