---
title: "Torps Ain't Cheap"
data_id: "torps-aint-cheap"
group: "Sinking ships"
pic: "guns/artillery-8-8-cm"
names: ["deck gun"]
---
The last hit on the ship has to be a shell from the deck gun or from an anti-aircraft gun. The ship can be damaged with torpedoes before that. It has to be an enemy warship, and aircraft do not count.

## Small warships

The smaller the ship, the fewer shells it takes. The number for each ship is worked out by the [Deck gun and flak calculator](/calculators/deck-gun-and-flak/). These are the enemy warships below the size of a destroyer.

<table class="data"><thead><tr><th>Ship</th><th>Kind</th></tr></thead><tbody>{% assign t = site.data.ships.data | where: "military", true | where: "in_traffic", true %}{% for s in t %}{% if s.category == "Patrol Boat" or s.category == "Fast Attack Craft" or s.category == "Trawler" or s.category == "Corvette" %}<tr><td>{{ s.id | ref: "ships" }}</td><td>{{ s.category }}</td></tr>{% endif %}{% endfor %}</tbody></table>
