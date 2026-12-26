---
title: "Diver"
data_id: "diverskill"
names: ["diving"]
sources: {"Lead": ["text", "code"], "All": ["data", "code"]}
---
{% assign rules = site.data.rules.data %}{% assign fx = site.data.station_rules.data %}
The officer works faster while diving to a wreck. If the air supply is cut off, the officer lasts {{ rules.diver_air }} times as long as others.

A diver goes down from the [winch](/stations/winch/) and has to wear a {{ "diving-suit" | ref: "supplies" }}.
