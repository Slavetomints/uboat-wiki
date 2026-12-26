---
title: "Replacement parts"
data_id: "replacement-parts"
names: ["spare parts"]
---
{% assign rules = site.data.rules.data %}
## Use

Engineers use them up when they repair a device that needs parts. Whether a device does is on its page under [Stations](/stations/).

## Making them on board

A {{ "salvager" | ref: "crew" }} turns {{ rules.scrap_per_part }} scrap into 1 part in the [workshop](/stations/workshop/). The Type II boats have no workshop.

How long repairs take is on [Flooding and repairs](/how-it-works/flooding-and-repairs/).
