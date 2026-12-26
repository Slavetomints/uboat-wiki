---
title: "Sonar decoy \"Bold\""
data_id: "sonar-decoy"
names: ["Bold", "pillenwerfer"]
---
{% assign rules = site.data.rules.data %}
## Use

The decoy is thrown out through the [pill thrower](/stations/pill-thrower/). It stays in the water for {{ rules.decoy_minutes | round }} minutes and covers the boat. Right next to it, sonar and hydrophones pick the boat up only {{ rules.decoy_percent }}% as well as normal. That fades to no effect {{ rules.decoy_m | num }} m away.

It works best when the boat is deeper than the decoy.

## Getting it

It is unlocked by the project {{ "research-sonar-decoys" | ref: "projects" }}.
