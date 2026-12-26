---
title: "Ammunition"
layout: "plain"
data_ids: ["ammo-small-calibre-he", "ammo-small-calibre-ap", "ammo-large-calibre-he", "ammo-large-calibre-ap"]
names: ["ammo", "HE", "AP", "shells"]
description: "Deck gun and anti-aircraft ammunition in UBOAT: prices, stack sizes and the difference between HE and AP."
sources: {"Prices": ["data"], "HE or AP": ["text"], "Which gun": ["data"]}
---
{% assign ids = "ammo-small-calibre-he,ammo-small-calibre-ap,ammo-large-calibre-he,ammo-large-calibre-ap" | split: "," %}
## Prices

<div class="scroll"><table class="data"><thead><tr><th></th><th>Ammo</th><th class="n">Cost</th><th class="n">Fits in one slot</th></tr></thead><tbody>
{% for id in ids %}{% assign i = id | find_row: "supplies" %}<tr><td class="thumb">{% include pic.html kind="items" id=i.id alt="" %}</td><td id="{{ i.id }}">{{ i.name }}</td><td class="n">{{ i.price | price }}</td><td class="n">{{ i.stack | num }}</td></tr>
{% endfor %}</tbody></table></div>

## HE or AP

HE does normal damage to hull and crew over a wide area and starts more fires. AP does high damage to the hull.

## Which gun

Large caliber is for the {{ "artillery-8-8-cm" | ref: "upgrades", "8.8 cm deck gun" }}. Small caliber is for the anti-aircraft guns.
