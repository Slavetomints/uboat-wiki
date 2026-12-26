---
title: "Bridge"
data_id: bridge
names: [observation spot, conning tower, lookout, watch, binoculars]
---
{% assign s = page.data_id | find_row: "stations" %}{% assign fx = site.data.station_rules.data %}{% assign rules = site.data.rules.data %}
The **bridge** is the open platform on top of the conning tower. The lookouts stand here while the boat is on the surface.

## Lookouts

The people on the bridge search the sea and the sky with binoculars. The boat finds ships and aircraft on the surface almost only through them, and with nobody on the bridge it is close to blind. An officer can be given the watch, with up to two sailors to help.

With the setting {{ "expanded-sailor-management" | ref: "settings" }} turned on, sailors can also be put on this watch in the schedule, two at a time, without an officer.

## Extra sailors

Sailors who stand watch with an officer make that officer see further.

| Extra sailors | Sight of the officer |
|---|---|
| 1 | {{ fx.bridge_sight[0] | round }}% further |
| 2 | {{ fx.bridge_sight[1] | round }}% further |

## Weather and darkness

Lookouts see less far at night, in fog and in bad weather. The {{ "searchlight" | ref: "stations" }} and red [cabin lights](/how-it-works/cabin-lights/) give back part of what darkness takes. The full rules for sight, both for the lookouts and for the enemy, are on [Being found](/how-it-works/being-found/).
