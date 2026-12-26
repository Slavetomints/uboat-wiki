---
title: "Handyman"
data_id: "handyman"
sources: {"Lead": ["text", "code"], "All": ["data", "code"]}
---
{% assign rules = site.data.rules.data %}
Repairs run {{ rules.handyman_speed }} times as fast, so a repair takes {{ 100 | divided_by: rules.handyman_speed | round }}% of the time.

{{ "a-matter-of-survival" | ref: "perks" }}, from {{ "retrieve-enigma-from-sunk-submarine" | ref: "objectives" }}, speeds repairs up too.
