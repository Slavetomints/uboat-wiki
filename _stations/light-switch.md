---
title: "Light switch"
data_id: light-switch
names: [lights, red light, blue light, white light]
---
{% assign s = page.data_id | find_row: "stations" %}{% assign fx = site.data.station_rules.data %}{% assign rules = site.data.rules.data %}
The **light switch** in the control room changes the colour of the lights in the whole boat. Each colour has a different effect on the crew.

## Colours

| Colour | Effect |
|---|---|
| White | Discipline comes back {{ rules.light_white_percent }}% faster |
| Red | Lookouts get back part of the sight that darkness and cloud take from them |
| Blue | The crew makes {{ rules.blue_light_percent }}% less noise and uses {{ rules.light_air_percent }}% less air |

How each colour works, and how much sight red light gives back, is explained on [Cabin lights](/how-it-works/cabin-lights/).

## Light bulbs

Explosions near the boat can break its light bulbs. The crew replaces them without using {{ "replacement-parts" | ref: "supplies", "replacement parts" }}.
