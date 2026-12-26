---
title: "Helmsman station"
data_id: helmsman-station
names: [rudder, steering, helm, wheel]
---
{% assign s = page.data_id | find_row: "stations" %}{% assign fx = site.data.station_rules.data %}{% assign rules = site.data.rules.data %}
The **helmsman station** is the place in the control room where a sailor steers the boat.

## Use

With the setting {{ "expanded-sailor-management" | ref: "settings" }} turned on, the station needs one sailor, and the boat cannot turn while nobody is there. With the setting turned off, the boat steers without a helmsman and the station has no effect. No officer has an order for this station.

The helmsman does not always steer from the control room. When that room is under water, or when the [attack periscope](/stations/attack-periscope/) is in use, the helmsman works from the conning tower.
