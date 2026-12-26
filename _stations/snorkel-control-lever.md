---
title: "Snorkel control lever"
data_id: snorkel-control-lever
names: [snorkel, schnorchel, mast]
---
{% assign s = page.data_id | find_row: "stations" %}{% assign fx = site.data.station_rules.data %}{% assign rules = site.data.rules.data %}
The **snorkel control lever** raises and lowers the snorkel. It is in the control room of the Type VII boats.

## Use

The lever does nothing until the boat has a snorkel, either the {{ "snorkel" | ref: "upgrades", "standard one" }} or the {{ "anti-radar-coated-snorkel" | ref: "upgrades", "one with an anti-radar coating" }}. Any crew member can pull it, even when the room is flooded.

With the snorkel up at periscope depth, fresh air comes into the boat and the [diesel engines](/stations/diesel-engines/) can run under water. The boat can then charge its batteries and refresh its air without coming to the surface.
