---
title: "Gunner"
data_id: "gunner"
sources: {"Lead": ["text", "code"], "All": ["data", "code"]}
---
{% assign rules = site.data.rules.data %}
{% assign p = rules.gunner | times: 100 | round %}Spread, recoil and how long the recoil lasts all drop to {{ p }}% of normal.
