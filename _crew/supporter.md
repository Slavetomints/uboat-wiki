---
title: "Supporter"
data_id: "supporter"
sources: {"Lead": ["text", "code"], "All": ["data", "code"]}
---
{% assign rules = site.data.rules.data %}{% assign fx = site.data.station_rules.data %}
When stress reaches 100%, a sailor panics and stress falls back to {{ rules.stress_reset_percent }}%. With this officer on board, nobody panics the first time that happens during an assignment. The skill is then used up, and it is ready again when the next assignment starts.

How stress builds up is described on [Stress and discipline](/how-it-works/stress-and-discipline/).
