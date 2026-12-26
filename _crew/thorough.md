---
title: "Thorough"
data_id: "thorough"
sources: {"Lead": ["text", "code"], "All": ["data", "code"]}
---
{% assign rules = site.data.rules.data %}{% assign fx = site.data.station_rules.data %}
Officers can maintain torpedoes at the [torpedo tubes](/stations/torpedo-tubes/), which lowers the chance that they fail to explode. The effect wears off after some time. A torpedo that was maintained by this officer stays maintained {{ rules.thorough_time }} times as long.

The chances of a dud with and without maintenance are on [Torpedo duds](/how-it-works/torpedo-duds/).
