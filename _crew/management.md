---
title: "Management"
data_id: "management"
sources: {"Lead": ["text", "code"], "All": ["data", "code"]}
---
{% assign rules = site.data.rules.data %}{% assign fx = site.data.station_rules.data %}
Officers can take sailors with them to help with their work. With this skill the officer can lead {{ rules.management_sailors }} more sailor than usual.

The extra sailor also makes the skills used at the [command station](/stations/command-station/) stronger, because {{ "iron-fist" | ref: "crew" }}, {{ "leader-personal-skills" | ref: "crew" }} and {{ "thrifty" | ref: "crew" }} count the sailors who are with the officer.
