---
title: "Ventilation system"
data_id: ventilation
names: [air, oxygen, CO2, potassium absorbers]
---
{% assign s = page.data_id | find_row: "stations" %}{% assign fx = site.data.station_rules.data %}{% assign rules = site.data.rules.data %}
The **ventilation system** cleans the air in the boat while it is under water, so that the crew can stay down for longer.

## Cleaning the air

The system can clean the same air only for so long. With realistic travel that is {{ fx.vent_minutes | round }} minutes, and it gets weaker as it goes. When fresh air comes in, on the surface or through a snorkel, it recovers.

## Potassium absorbers

The system holds {{ fx.vent_kg }} kg of {{ "potassium-absorbers" | ref: "supplies" }}. They go on cleaning the air when the system itself no longer can. They are used up one after another, and only while the ventilation is switched on.

The ventilation uses battery power and makes noise. The [Battery and air calculator](/calculators/battery-and-air/) works out how long the crew can stay under water with and without it.

How long the air lasts for each size of crew is on [Air on board](/how-it-works/air/).
