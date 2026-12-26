---
title: "Cabinet"
data_id: cabinet
names: [item storage, officer items, locker]
---
{% assign s = page.data_id | find_row: "stations" %}{% assign fx = site.data.station_rules.data %}{% assign rules = site.data.rules.data %}
The **cabinet** is a small piece of storage inside the boat, for the lighter items that officers use.

## Contents

It holds up to {{ s.device.kg }} kg. Larger supplies such as food, spare parts and ammunition do not go here but in the [storage room](/stations/storage-room/).
