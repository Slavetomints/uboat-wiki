---
title: "Pill thrower"
data_id: pill-thrower
names: [Bold, decoy launcher, pillenwerfer, sonar decoy]
---
{% assign s = page.data_id | find_row: "stations" %}{% assign fx = site.data.station_rules.data %}{% assign rules = site.data.rules.data %}
The **pill thrower** is a small launcher in the stern torpedo room of the Type VII boats. It throws out sonar decoys. The game adds it to boats from January 1940.

## Use

Each use launches one {{ "sonar-decoy" | ref: "supplies" }}, and any crew member can do it. What the decoy does to an enemy sonar is described on its own page.

Where the decoys come from depends on the setting {{ "manual-item-delivery" | ref: "settings" }}. With it turned off, the launcher takes them from the storage room by itself. With it turned on, someone has to carry a decoy to the launcher first.
