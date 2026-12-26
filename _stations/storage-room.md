---
title: "Storage room"
data_id: storage-room
names: [main storage, cargo, inventory]
---
{% assign s = page.data_id | find_row: "stations" %}{% assign fx = site.data.station_rules.data %}{% assign rules = site.data.rules.data %}
The **storage room** is the main storage of the boat, where all supplies bought in port are kept.

## Contents

It holds up to {{ s.device.kg | num }} kg. Food, {{ "replacement-parts" | ref: "supplies", "replacement parts" }}, ammunition and trade goods all go here. The [Loadout calculator](/calculators/loadout/) adds up what fits.

When the [galley](/stations/galley/) runs out of food, more is brought there from the storage room.

## Delivery

The setting {{ "manual-item-delivery" | ref: "settings" }} decides how supplies get to the place where they are needed. With it turned off, the crew takes them out of the storage room without walking there. With it turned on, somebody has to fetch and carry each one.
