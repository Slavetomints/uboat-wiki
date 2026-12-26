---
title: "Torpedo fire control boxes"
data_id: torpedo-fire-control-boxes
names: [fire control, salvo, tube selector]
---
{% assign s = page.data_id | find_row: "stations" %}{% assign fx = site.data.station_rules.data %}{% assign rules = site.data.rules.data %}
The **torpedo fire control boxes** are the switches in the control room that decide how torpedoes are launched.

## Use

The boxes set which tubes fire and in which order, which of the levers launches them, which torpedo room gets the gyro angle, and which device sends the direction of the target to the [torpedo calculator](/stations/torpedo-calculator/). The player works them in first person.

The boxes of the Type II boats have other salvos than those of the Type VII, because they have three bow tubes and not four.
