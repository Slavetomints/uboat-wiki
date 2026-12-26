---
title: "Ammunition storage"
data_id: ammunition-storage
names: [shells, deck gun ammo, flak ammo]
---
{% assign s = page.data_id | find_row: "stations" %}{% assign fx = site.data.station_rules.data %}{% assign rules = site.data.rules.data %}
**Ammunition storage** is the pair of containers on the deck of a U-boat that hold the shells and rounds ready for its guns.

## Containers

There is one container for each kind of gun. The container for the deck gun is only on the Type VII boats, because the Type II boats have no deck gun. The container for the anti-aircraft guns is on every boat.

| Container | Holds | Found on |
|---|---|---|
| Deck gun | {{ fx.large_kg }} kg | Type VII |
| Anti-aircraft guns | {{ fx.large_kg }} kg | Every U-boat |

Both sit outside the pressure hull, so nothing shields them from a blast and all of its damage gets through. The different shells, and which gun fires which, are described on [Ammunition](/supplies/ammunition/).
