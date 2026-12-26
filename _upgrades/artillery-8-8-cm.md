---
title: "Gun - 8.8 cm"
data_id: "artillery-8-8-cm"
names: ["88", "deck gun", "8.8 cm"]
---
{% assign gun = site.data.guns.data | where: "id", "artillery-8-8-cm" | first %}## Stats

<table class="data"><tbody><tr><td>Range</td><td class="n">{{ gun.range | num }} m</td></tr><tr><td>Reload</td><td class="n">{{ gun.reload | num }} seconds</td></tr></tbody></table>

It fires {{ "ammo-large-calibre-he" | ref: "supplies", "large caliber ammo" }}.
