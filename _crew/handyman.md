---
title: "Handyman"
data_id: "handyman"
sources: {"Lead": ["text", "code"], "All": ["data", "code"]}
---
{% assign rules = site.data.rules.data %}{% assign fx = site.data.station_rules.data %}
The officer repairs devices and leaks {{ rules.handyman_speed }} times as fast, so a repair takes {{ 100 | divided_by: rules.handyman_speed | round }}% of the usual time. How long the repairs of each device take is in the [Repair and flooding calculator](/calculators/flooding/).

The reward skill {{ "a-matter-of-survival" | ref: "perks" }}, from the campaign objective {{ "retrieve-enigma-from-sunk-submarine" | ref: "objectives" }}, speeds up repairs as well.
