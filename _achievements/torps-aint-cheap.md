---
title: "Torps Ain't Cheap"
data_id: "torps-aint-cheap"
group: "Sinking ships"
pic: "guns/artillery-8-8-cm"
names: ["deck gun"]
---
The last hit has to be a shell from your deck gun or flak. Torpedoes before that are fine. Aircraft don't count.

## Good to know

- The ship has to be an enemy warship. The small ones: {% assign t = site.data.ships.data | where: "military", true | where: "in_traffic", true %}{% for s in t %}{% if s.category == "Patrol Boat" or s.category == "Fast Attack Craft" or s.category == "Trawler" or s.category == "Corvette" %}{{ s.id | ref: "ships" }}, {% endif %}{% endfor %}and then the destroyers.
- The [Deck gun and flak calculator](/calculators/deck-gun-and-flak/) works out the shells for a ship.
