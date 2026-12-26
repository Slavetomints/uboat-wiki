---
title: "Electric engines"
data_id: electric-engines
names: [electric motors, e-motors, batteries, gears]
---
{% assign s = page.data_id | find_row: "stations" %}{% assign fx = site.data.station_rules.data %}{% assign rules = site.data.rules.data %}
The **electric engines** drive the boat under water. They need no air and are quieter than the diesel engines, but they empty the battery.

## Gears

The engines run without a crew, but only in the lower gears. An officer unlocks the fourth gear forward and the third gear back. With sailors to help the officer, every gear can be used and the engines need less power.

| At the engines | Gears | Battery used | Longest wait for a gear change |
|---|---|---|---|
| Nobody | First 3 forward, first 2 back | Normal | {{ fx.gear_seconds[0] }} s |
| Officer | {{ fx.gear_locked }} forward, {{ fx.gear_locked | minus: 1 }} back | Normal | {{ fx.gear_seconds[0] }} s |
| Officer and 1 sailor | All | {{ fx.motor_energy[0] | round }}% less | {{ fx.gear_seconds[1] }} s |
| Officer and 2 sailors | All | {{ fx.motor_energy[1] | round }}% less | {{ fx.gear_seconds[2] }} s |

The saving in power is multiplied with the saving from the [navigator's station](/stations/navigators-station/).

## Battery

Without a snorkel these are the only engines that work under water, so the charge in the battery decides how long the boat can move there. Faster gears use much more of it. The [Battery and air calculator](/calculators/battery-and-air/) gives the time and the distance for each gear. The battery is charged by the [diesel engines](/stations/diesel-engines/) and grows with the {{ "accumulators-i" | ref: "upgrades", "Accumulators" }} upgrades.

How long a full battery lasts in every gear is on [Batteries](/how-it-works/batteries/).
