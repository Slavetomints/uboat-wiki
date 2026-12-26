---
title: Navigation
names: [position, lost, navigation table, map]
description: "Navigation quality in UBOAT: when it drops, when you can get lost and who can raise it above 100%."
sources: { All: [data, code, sums] }
---
{% assign rules = site.data.rules.data %}
**Navigation** is how the crew keeps track of the position of the boat. When nobody does it, the crew slowly loses certainty about where it is, until the boat gets lost.

## Navigation quality

The game measures this as a percentage. It drops while nobody works at the [navigator's station](/stations/navigators-station/) and the boat is away from land. On Realistic travel it goes from 100% to 0% in about {{ rules.nav_hours }} hours. Below {{ rules.lost_from_percent }}% the game calls it low accuracy.

The boat cannot get lost as long as there is any quality left. At 0% there is a {{ rules.lost_chance_percent }}% chance to get lost for each kilometre it travels.

## Raising it

An officer at the navigator's station raises the quality again. A {{ "navigator" | ref: "crew" }} can bring it up to {{ rules.navigator_percent }}% instead of 100%. It climbs about as fast as it drops without an officer.

Close to a place that is always on the map, such as a port, the crew can see where it is, and the quality goes straight back to 100%.

The [gyrocompass](/stations/gyrocompass/) makes the work at the station {{ rules.gyro_times }} times as fast and cuts the chance to get lost by {{ rules.gyro_lost_percent }}%. It uses power and makes a little noise.

## When you are lost

A lost boat no longer knows its position on the map. An officer at the navigator's station has to find it again. Out at sea on Realistic travel that takes about {{ rules.nav_hours }} hours without the gyrocompass. Near land it goes {{ rules.nav_land }} times as fast.
