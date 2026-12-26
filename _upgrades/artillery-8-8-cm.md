---
title: "Gun - 8.8 cm"
data_id: "artillery-8-8-cm"
names: ["88", "deck gun", "8.8 cm"]
---
{% assign gun = site.data.guns.data | where: "id", "artillery-8-8-cm" | first %}{% assign rules = site.data.rules.data %}
The gun stands on the deck in front of the conning tower and is fired from the surface. It reaches {{ gun.range | num }} m and takes {{ gun.reload | num }} seconds to load the next shell. It fires {{ "ammo-large-calibre-he" | ref: "supplies", "large caliber ammo" }}, one shell at a time.

The crew gets more accurate with every shot at the same target, as described on [Gunnery](/how-it-works/gunnery/). Ships within {{ rules.gun_heard_km }} km notice the firing. How many shells a ship takes is in the [Deck gun and flak calculator](/calculators/deck-gun-and-flak/).

The gun slows the boat down under water. It can be taken off for free with the option {{ "removed-deck-gun" | ref: "upgrades" }}.

## Stats

<table class="data"><tbody><tr><td>Calibre</td><td class="n">{{ gun.calibre | num }} mm</td></tr><tr><td>Range</td><td class="n">{{ gun.range | num }} m</td></tr><tr><td>Reload</td><td class="n">{{ gun.reload | num }} seconds</td></tr></tbody></table>
