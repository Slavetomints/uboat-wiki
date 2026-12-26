---
title: "Tough"
data_id: "tough"
sources: {"Lead": ["text", "code"], "All": ["data", "code"]}
---
{% assign rules = site.data.rules.data %}{% assign fx = site.data.station_rules.data %}
{% assign l = site.data.levels.data %}The officer has {{ rules.tough_health | num }} more health than others of the same level. The description in the game speaks of one point. Without the skill an officer has {{ l[1].health }} health at level 1 and {{ l[5].health }} at level 5.
