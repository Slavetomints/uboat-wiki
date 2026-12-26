---
title: "Sonar decoy \"Bold\""
data_id: "sonar-decoy"
names: ["Bold", "pillenwerfer"]
---
{% assign rules = site.data.rules.data %}
## Use

It lasts {{ rules.decoy_minutes | round }} minutes. Right next to it, sonar and hydrophones pick you up only {{ rules.decoy_percent }}% as well as normal. That fades to no effect {{ rules.decoy_m | num }} m away.

It works best when the boat is deeper than the decoy.

## Getting it

The project is {{ "research-sonar-decoys" | ref: "projects" }}.
