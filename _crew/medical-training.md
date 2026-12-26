---
title: "Paramedic"
data_id: "medical-training"
names: ["medic", "healing"]
sources: {"Lead": ["text", "code"], "All": ["data", "code"]}
---
{% assign rules = site.data.rules.data %}{% assign fx = site.data.station_rules.data %}
The officer can treat hurt and ill crew members without a {{ "medkit" | ref: "supplies" }}. Other radiomen can only do so while there is a medkit in storage.

With a medkit the officer treats {{ rules.medkit_trained | num }} times as fast. Other radiomen treat {{ rules.medkit_radioman }} times as fast with one.
