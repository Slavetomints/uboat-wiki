---
title: "Navigator's station"
data_id: navigators-station
names: [navigation table, map table, chart table]
---
{% assign s = page.data_id | find_row: "stations" %}{% assign fx = site.data.station_rules.data %}{% assign rules = site.data.rules.data %}
The **navigator's station** is the chart table in the control room. An officer who works here keeps track of where the boat is.

## Position

Away from the coast the crew slowly loses certainty about the position of the boat. An officer at the chart table keeps it known. When the boat is already lost, the same officer can work out the position again. The rules are on [Navigation](/how-it-works/navigation/). The {{ "gyrocompass" | ref: "stations" }} makes the work here faster.

The map can be opened at the table by anyone, also when no officer works there.

## Extra sailors

Up to two sailors can help the officer. Better navigation means a shorter way, so the engines use less fuel and less battery power.

| Extra sailors | Fuel and battery used by the engines |
|---|---|
| 1 | {{ fx.nav_fuel[0] | round }}% less |
| 2 | {{ fx.nav_fuel[1] | round }}% less |

This is multiplied with the saving from the crew at the [diesel engines](/stations/diesel-engines/) or the [electric engines](/stations/electric-engines/). The [Fuel and range calculator](/calculators/fuel-and-range/) puts them together.
