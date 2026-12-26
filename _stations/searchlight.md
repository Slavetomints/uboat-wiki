---
title: "Searchlight"
data_id: searchlight
names: [reflector, spotlight]
---
{% assign s = page.data_id | find_row: "stations" %}{% assign fx = site.data.station_rules.data %}{% assign rules = site.data.rules.data %}
The **searchlight** is a lamp on the conning tower that helps the lookouts at night.

## Use

While the searchlight is on, lookouts see further in the dark and a little further in fog. It also makes the boat itself easier for the enemy to see. Anyone can switch it on and off. How sight works in the dark, for both sides, is on [Being found](/how-it-works/being-found/).

It has no protection against explosions, but it can be repaired without {{ "replacement-parts" | ref: "supplies", "replacement parts" }}.
