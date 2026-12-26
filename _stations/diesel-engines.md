---
title: "Diesel engines"
data_id: diesel-engines
names: [diesels, surface engines, smoke, gears]
---
{% assign s = page.data_id | find_row: "stations" %}{% assign fx = site.data.station_rules.data %}{% assign rules = site.data.rules.data %}
The **diesel engines** drive the boat on the surface and charge its batteries. They need a constant supply of air.

## Gears

The engines run without a crew, but only in the lower gears. An officer unlocks the fourth gear forward and the third gear back. With sailors to help the officer, every gear can be used, the engines burn less fuel, and the crew answers an order for a new speed sooner.

| At the engines | Gears | Fuel used | Longest wait for a gear change |
|---|---|---|---|
| Nobody | First 3 forward, first 2 back | Normal | {{ fx.gear_seconds[0] }} s |
| Officer | {{ fx.gear_locked }} forward, {{ fx.gear_locked | minus: 1 }} back | Normal | {{ fx.gear_seconds[0] }} s |
| Officer and 1 sailor | All | {{ fx.diesel_fuel[0] | round }}% less | {{ fx.gear_seconds[1] }} s |
| Officer and 2 sailors | All | {{ fx.diesel_fuel[1] | round }}% less | {{ fx.gear_seconds[2] }} s |

The saving in fuel is multiplied with the saving from the [navigator's station](/stations/navigators-station/). The [Fuel and range calculator](/calculators/fuel-and-range/) shows how far the boat gets with each crew and gear.

## Air and power

Because they need air, the engines only run on the surface, or just below it with a snorkel that is raised with the [snorkel control lever](/stations/snorkel-control-lever/). Under water the [electric engines](/stations/electric-engines/) take over. While the diesel engines run they charge the batteries, and the [Battery and air calculator](/calculators/battery-and-air/) works out how long that takes.

## Smoke and lubricant

The two fastest gears strain the engines. After some time they begin to smoke, and the smoke can be seen from far away. Then {{ "lubricant" | ref: "supplies" }} makes the smoke harder to see: without it, the smoke is {{ rules.smoke_dry_times }} times as easy to spot. The engines have a shelf of their own for it. The strain goes down again in the slower gears.

What each gear burns, and how far each boat gets, is on [Fuel](/how-it-works/fuel/).
