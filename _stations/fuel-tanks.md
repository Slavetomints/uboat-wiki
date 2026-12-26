---
title: "Fuel tanks"
data_id: fuel-tanks
names: [diesel fuel, fuel, saddle tank]
---
{% assign s = page.data_id | find_row: "stations" %}{% assign fx = site.data.station_rules.data %}{% assign rules = site.data.rules.data %}
The **fuel tanks** hold the diesel fuel of the boat. They are part of the hull and nobody works at them.

## Capacity

| U-boat | Fuel |
|---|---|
{% for b in site.data.calc.data.boats %}| {{ b.id | ref: "boats" }} | {{ b.tank | num }} kg |
{% endfor %}

The fuel is burned by the [diesel engines](/stations/diesel-engines/) and, on the Type VII boats, by the [diesel compressor](/stations/diesel-compressor/). How far the boat gets on a full tank depends on the gear, the crew at the engines and the navigator, and is worked out by the [Fuel and range calculator](/calculators/fuel-and-range/). The tanks are filled in port.
