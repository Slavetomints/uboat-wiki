---
title: Torpedo Mechanic
data_id: torpedo-mechanic
sources: { Lead: [text, code, sums], All: [data, code] }
---
{% assign rules = site.data.rules.data %}{% assign fx = site.data.station_rules.data %}
{% assign both = rules.torpedo_mechanic_speed | times: rules.quick_loading_speed %}The officer mounts and greases torpedoes {{ rules.torpedo_mechanic_speed }} times as fast, so this part of the loading takes {{ 100 | divided_by: rules.torpedo_mechanic_speed | round }}% of the usual time. Warming up a torpedo is not faster.

The skill counts for the officer who does the loading at the [torpedo tubes](/stations/torpedo-tubes/), and for nobody else on board. It adds up with {{ "quick-loading" | ref: "perks" }}, the reward for the campaign objective {{ "britain-minelaying" | ref: "objectives" }}. An officer with both works {{ both | round: 2 }} times as fast.
