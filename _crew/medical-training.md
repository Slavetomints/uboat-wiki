---
title: "Paramedic"
data_id: "medical-training"
names: ["medic", "healing"]
sources: {"Lead": ["text", "code"], "All": ["data", "code"]}
---
{% assign rules = site.data.rules.data %}
## With a medkit

This officer treats {{ rules.medkit_trained | num }} times as fast with a {{ "medkit" | ref: "supplies", "medkit" }}. Other radiomen get {{ rules.medkit_radioman }} times.
