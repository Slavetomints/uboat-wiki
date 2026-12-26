---
title: Torpedo Mechanic
data_id: torpedo-mechanic
sources: { Lead: [text, code, sums], All: [data, code] }
---
{% assign rules = site.data.rules.data %}{% assign both = rules.torpedo_mechanic_speed | times: rules.quick_loading_speed %}
It counts for the officer who does the loading, and nobody else on board. Mounting and greasing run {{ rules.torpedo_mechanic_speed }} times as fast, so they take {{ 100 | divided_by: rules.torpedo_mechanic_speed | round }}% of the time. Warming up is not faster.

{{ "quick-loading" | ref: "perks" }}, the reward for {{ "britain-minelaying" | ref: "objectives" }}, stacks with it. An officer with both works {{ both | round: 2 }} times as fast.
