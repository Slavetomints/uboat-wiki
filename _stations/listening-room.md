---
title: "Listening room"
data_id: listening-room
names: [hydrophone, sonar, GHG, KDB, passive sonar, radar detector]
---
{% assign s = page.data_id | find_row: "stations" %}{% assign fx = site.data.station_rules.data %}{% assign rules = site.data.rules.data %}
The **listening room** is the place on board where a radioman uses the hydrophone and the radar detector.

## The two devices

Which device can be used depends on where the boat is. Under water the operator listens with the hydrophone, which picks up the engines of ships. On the surface the operator uses the radar detector, if the boat has one, which gives a warning when an enemy radar is near.

| Where the boat is | Device |
|---|---|
| Under water | Hydrophone |
| On the surface | Radar detector |

Every boat starts with a hydrophone, and better ones can be bought. They are listed on [Upgrades](/upgrades/) with their ranges. A radar detector always has to be bought. Which radars each of them hears is on [Radar warning](/how-it-works/radar-warning/).

## Operator

A {{ "radioman" | ref: "crew" }} uses both devices at full strength. Officers of other classes only reach {{ fx.hydro_other | round }}%. One sailor can help. An officer alone hears over 75% of the range of the device, and an officer with a sailor over 100%, so the sailor adds a third. The description in the game says 25%.

The skill {{ "sensitive-hearing" | ref: "crew" }} adds another {{ rules.hearing_range_percent }}%.

## Noise

Other sounds make it harder to hear a ship. The engines and machines of the boat are the closest of them. Explosions nearby drown out everything for a moment, and close to the surface the sound of the waves gets in the way.
