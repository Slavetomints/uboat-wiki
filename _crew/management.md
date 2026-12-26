---
title: "Management"
data_id: "management"
sources: {"Lead": ["text", "code"], "All": ["data", "code"]}
---
{% assign rules = site.data.rules.data %}
The officer can lead {{ rules.management_sailors }} more sailor. That also makes the command station skills stronger, because {{ "iron-fist" | ref: "crew" }}, {{ "leader-personal-skills" | ref: "crew" }} and {{ "thrifty" | ref: "crew" }} count the sailors with the officer.
