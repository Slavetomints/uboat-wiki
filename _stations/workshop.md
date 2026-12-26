---
title: "Workshop"
data_id: workshop
names: [salvage, scrap, replacement parts, repair]
---
{% assign s = page.data_id | find_row: "stations" %}{% assign fx = site.data.station_rules.data %}{% assign rules = site.data.rules.data %}
The **workshop** is a bench in the stern torpedo room of the Type VII boats where scrap is made into replacement parts.

## Making parts

An officer turns {{ rules.scrap_per_part }} pieces of scrap into 1 {{ "replacement-parts" | ref: "supplies", "replacement part" }}, which takes {{ fx.scrap_seconds }} seconds of work. Scrap is left over when an officer with the skill {{ "thrifty" | ref: "crew" }} uses a replacement part for a repair. The game makes scrap in no other way.

Any officer can be ordered to work here. An officer with the skill {{ "salvager" | ref: "crew" }} is the first the game sends here without an order.
