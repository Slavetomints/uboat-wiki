---
title: Torpedo duds
names: [dud, misfire, impact angle, pistol]
description: "Torpedo duds in UBOAT: the chance for every torpedo and impact angle on Basic, Semi-realistic and Realistic flaws, with and without maintenance."
sources: { Lead: [text, code], Dud chances: [data, code, sums], Good and bad angles: [data, code], Maintenance: [data, code, text], Magnetic setting: [data, code] }
---
{% assign rules = site.data.rules.data %}
A **dud** is a torpedo that hits its target and does not explode. How often that happens depends on the torpedo, on the angle at which it hits, on maintenance and on the setting {{ "torpedo-flaws" | ref: "settings" }}. The Balanced preset uses Semi-realistic. The [Torpedo damage calculator](/calculators/torpedo-damage/) includes duds in its results.

Torpedoes can be set to go off on impact or by the magnetic field of the ship. Duds only happen on the impact setting. The magnetic setting fails in other ways, which are described at the end.

## Dud chances

{% assign shown = "" %}<div class="scroll"><table class="data"><thead><tr><th rowspan="2">Torpedo</th><th colspan="2">Semi-realistic, good angle</th><th colspan="2">Semi-realistic, bad angle</th><th colspan="2">Basic, any angle</th></tr><tr><th class="n">Not maintained</th><th class="n">Maintained</th><th class="n">Not maintained</th><th class="n">Maintained</th><th class="n">Not maintained</th><th class="n">Maintained</th></tr></thead><tbody>
{% assign models = "T1,T2,T3,T5" | split: "," %}{% for m in models %}{% assign t = site.data.torpedoes.data | where: "model", m | first %}<tr><td>{% assign mp = site.torpedoes | where: "model", m | first %}<a href="{{ mp.url | relative_url }}">{{ m }}</a></td>{% assign d = t.duds %}<td class="n">{{ d.semi_good[0] }}%</td><td class="n">{{ d.semi_good[1] }}%</td><td class="n">{{ d.semi_bad[0] }}%</td><td class="n">{{ d.semi_bad[1] }}%</td><td class="n">{{ d.simple[0] }}%</td><td class="n">{{ d.simple[1] }}%</td></tr>
{% endfor %}</tbody></table></div>

On Realistic, a good angle is the same as Semi-realistic without maintenance, and a bad angle is always a dud. Maintenance does not lower the good angle chance there.

## Good and bad angles

The pistol is the part of the torpedo that sets off the explosion. The flatter the angle at which the torpedo hits, the more likely the pistol is to fail. Angles are measured from a square hit, so 0° is straight into the side of the ship. Later pistols accept flatter hits than the Pi1.

<div class="scroll"><table class="data"><thead><tr><th>Torpedo</th><th class="n">Always good up to</th><th class="n">Always bad from</th></tr></thead><tbody>
{% for t in site.data.torpedoes.data %}{% unless t.prototype %}<tr><td>{{ t.id | ref: "torpedoes" }}</td><td class="n">{{ t.contact_always | num }}°</td><td class="n">{{ t.contact_never | num }}°</td></tr>
{% endunless %}{% endfor %}</tbody></table></div>

Between the two, each torpedo gets its own random limit when it is fired. Maintenance moves that limit towards the high end.

## Maintenance

Maintenance lowers the chance of a dud. An officer does it at the [torpedo tubes](/stations/torpedo-tubes/), and its effect lasts for a certain time. The {{ "thorough" | ref: "crew" }} skill makes it last {{ rules.thorough_time }} times as long.

<table class="data"><thead><tr><th>Torpedo</th><th class="n">Stays maintained</th><th class="n">With Thorough</th></tr></thead><tbody>
{% for m in models %}{% assign t = site.data.torpedoes.data | where: "model", m | first %}<tr><td>{% assign mp = site.torpedoes | where: "model", m | first %}<a href="{{ mp.url | relative_url }}">{{ m }}</a></td><td class="n">{{ t.maintained_minutes }} minutes</td><td class="n">{{ t.maintained_minutes | times: rules.thorough_time | round }} minutes</td></tr>
{% endfor %}</tbody></table>

## Magnetic setting

A torpedo on the magnetic setting is meant to pass under the ship and go off there, so the angle does not matter. It can fail in two ways: by going off too early, on the way to the target, or by not going off under the ship. The chances are different for each version and are given on the page of each torpedo.

## See also

- [G7a torpedo (T1)](/torpedoes/g7a-t1/#duds-and-early-explosions)
