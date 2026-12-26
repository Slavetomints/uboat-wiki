---
title: "Ammunition"
layout: "plain"
overview: true
names: ["ammo", "HE", "AP", "shells"]
description: "Deck gun and anti-aircraft ammunition in UBOAT: prices, stack sizes and the difference between HE and AP."
sources: {"Prices": ["data"], "HE or AP": ["data","code"], "Which gun": ["data"]}
---
{% assign ids = "ammo-small-calibre-he,ammo-small-calibre-ap,ammo-large-calibre-he,ammo-large-calibre-ap" | split: "," %}
**Ammunition** is what the guns of the U-boat fire. There are two calibers, large for the deck gun and small for the anti-aircraft guns, and each comes as HE (high explosive) and AP (armor piercing). It is bought in port and kept in the [ammunition storage](/stations/ammunition-storage/) and the main storage. How the crew aims is on [Gunnery](/how-it-works/gunnery/).

## Prices

AP and HE cost the same.

<div class="scroll"><table class="data"><thead><tr><th></th><th>Ammo</th><th class="n">Cost</th><th class="n">Fits in one slot</th></tr></thead><tbody>
{% for id in ids %}{% assign i = id | find_row: "supplies" %}<tr><td class="thumb">{% include pic.html kind="items" id=i.id alt="" %}</td><td id="{{ i.id }}">{{ i.id | ref: "supplies" }}</td><td class="n">{{ i.price | price }}</td><td class="n">{{ i.stack | num }}</td></tr>
{% endfor %}</tbody></table></div>

## HE or AP

The two kinds differ in how much damage they do and how far around the hit it reaches.

{% assign g = site.data.calc.data.guns %}<div class="scroll"><table class="data"><thead><tr><th>Shell</th><th class="n">Hull damage</th><th class="n">Reaches</th></tr></thead><tbody>
<tr><td>8.8 cm HE</td><td class="n">{{ g.shells[1].damage }}</td><td class="n">{{ g.shells[1].radius }} m</td></tr>
<tr><td>8.8 cm AP</td><td class="n">{{ g.shells[0].damage }}</td><td class="n">{{ g.shells[0].radius }} m</td></tr>
<tr><td>2 cm HE</td><td class="n">{{ g.small[0].damage }}</td><td class="n">{{ g.small[0].radius }} m</td></tr>
<tr><td>2 cm AP</td><td class="n">{{ g.small[1].damage }}</td><td class="n">{{ g.small[1].radius }} m</td></tr>
</tbody></table></div>

- AP does more damage to the hull. HE hurts crew over a wider area and is 4 times as likely to start fires.
- The game gives AP shells an armor piercing value, but nothing uses it. Against thick armor AP is only better because it does more damage.
- The [Deck gun and flak calculator](/calculators/deck-gun-and-flak/) shows how many shells each ship takes.

## Which gun

Large caliber is for the {{ "artillery-8-8-cm" | ref: "upgrades", "8.8 cm deck gun" }}. Small caliber is for the anti-aircraft guns.
