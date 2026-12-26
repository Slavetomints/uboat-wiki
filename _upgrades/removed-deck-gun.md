---
title: "Removed deck gun"
data_id: "removed-deck-gun"
names: ["no deck gun"]
---
{% assign rules = site.data.rules.data %}
The deck gun stands in the flow of water when the boat is submerged and slows it down. Without the gun the boat has less drag and moves faster under water with the same engine order. The change comes in gradually as the boat dives, and is complete once the deck is {{ rules.gun_drag_m }} m deep. Speed on the surface stays the same.

A boat without the gun has to sink ships with torpedoes or mines, and it cannot finish off a damaged ship with shells. The {{ "artillery-8-8-cm" | ref: "upgrades" }} can be bought back in port. Anti-aircraft guns on the conning tower are not affected.
