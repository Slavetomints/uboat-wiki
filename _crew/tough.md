---
title: "Tough"
data_id: "tough"
sources: {"Lead": ["text", "code"], "All": ["data", "code"]}
---
{% assign rules = site.data.rules.data %}
{% assign l = site.data.levels.data %}The officer gets {{ rules.tough_health | num }} more health. The tooltip says less.

Without it, an officer has {{ l[1].health }} at level 1 and {{ l[5].health }} at level 5.
