---
title: "Cleaning station"
data_id: cleaning-station
names: [cleaning, dirt, neglected interiors]
---
{% assign s = page.data_id | find_row: "stations" %}{% assign fx = site.data.station_rules.data %}{% assign rules = site.data.rules.data %}
The **cleaning station** is the place where a sailor works to keep the boat clean.

## Use

The station only matters with the setting {{ "expanded-sailor-management" | ref: "settings" }} turned on. Cleaning is then a job in the schedule for one sailor at a time. With the setting turned off, sailors may still be seen cleaning, but the boat does not get dirty.

## Dirt

Dirt builds up all the time while the boat is at sea. If nobody cleans, a clean boat is completely dirty after {{ fx.dirt_full_hours }} hours. Discipline starts to fall when the boat is more than {{ fx.dirt_percent | round }}% dirty, which takes {{ fx.dirt_hours }} hours.

One sailor removes dirt as fast as it builds up. Nobody cleans while the alarm is on or during silent running, so dirt keeps growing at those times. In port no dirt builds up.
