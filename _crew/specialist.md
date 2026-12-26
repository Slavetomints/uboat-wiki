---
title: "Expert"
data_id: "specialist"
names: ["Specialist"]
sources: {"Lead": ["text", "code"], "All": ["data", "code"]}
---
{% assign rules = site.data.rules.data %}{% assign fx = site.data.station_rules.data %}
{% assign f = rules.specialist_percent | plus: 100 | divided_by: 100.0 %}The officer works {{ rules.specialist_percent }}% faster on projects at [headquarters](/headquarters/), so a project takes {{ 100 | divided_by: f | round }}% of the usual time.

The game also describes a bonus for this skill at the [command station](/stations/command-station/). In this build it has no effect there.
