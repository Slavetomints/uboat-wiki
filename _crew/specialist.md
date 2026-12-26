---
title: "Expert"
data_id: "specialist"
names: ["Specialist"]
sources: {"Lead": ["text", "code"], "All": ["data", "code"]}
---
{% assign rules = site.data.rules.data %}
{% assign f = rules.specialist_percent | plus: 100 | divided_by: 100.0 %}A project takes {{ 100 | divided_by: f | round }}% of the time.
