---
title: "Bilges"
data_id: bilges
names: [bilge water, flooding, control room water]
---
{% assign s = page.data_id | find_row: "stations" %}{% assign fx = site.data.station_rules.data %}{% assign rules = site.data.rules.data %}
The **bilges** are the space under the floor of the control room, at the lowest point of the boat, where water collects.

## Water in the boat

Water that comes in through a leak first stands in the room it came into. The [pump](/stations/pump/) removes it from there and from the bilges, and needs electric power to do so.

With the setting {{ "realistic-bilge" | ref: "settings" }} turned on, water also gathers in the bilges when nothing is broken. It comes in around the propeller shafts and the periscopes, and as rain through an open hatch in the conning tower. The pump then has to be run from time to time. With the setting turned off this water does not exist.
