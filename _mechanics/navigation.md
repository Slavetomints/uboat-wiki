---
title: Navigation
names: [position, lost, navigation table, map]
description: "Navigation quality in UBOAT: when it drops, when you can get lost and who can raise it above 100%."
sources: { All: [data, code, sums] }
---
{% assign rules = site.data.rules.data %}
## Navigation quality

It drops when nobody is at the navigation table and you are away from land. On Realistic travel it goes from 100% to 0% in about {{ rules.nav_hours }} hours. Below {{ rules.lost_from_percent }}% the game calls it low accuracy.

At 0% there is a {{ rules.lost_chance_percent }}% chance to get lost for each km you travel.

## Raising it

Put an officer at the navigation table. A {{ "navigator" | ref: "crew" }} can bring it up to {{ rules.navigator_percent }}% instead of 100%. With a working officer it climbs about as fast as it drops.

Close to a place that is always on the map, such as a port, it goes straight back to 100%.

The gyrocompass makes the work at the table {{ rules.gyro_times }} times as fast and cuts the chance to get lost by {{ rules.gyro_lost_percent }}%. It uses power and makes a little noise.

## When you are lost

An officer at the navigation table has to find your position again. Out at sea on Realistic travel that takes about {{ rules.nav_hours }} hours without the gyrocompass. Near land it goes {{ rules.nav_land }} times as fast.
