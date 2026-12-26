---
title: "Salvager"
data_id: "salvager"
sources: {"Lead": ["text", "code"], "All": ["data", "code"]}
---
{% assign rules = site.data.rules.data %}{% assign fx = site.data.station_rules.data %}
The officer can make {{ "replacement-parts" | ref: "supplies" }} from scrap in the [workshop](/stations/workshop/). One part takes {{ rules.scrap_per_part }} scrap and {{ fx.scrap_seconds }} seconds of work.

Scrap is left over from repairs that were done by an officer with the skill {{ "thrifty" | ref: "crew" }}, so the two skills belong together. They do not have to be held by the same officer. The Type II boats have no workshop, and the skill cannot be used there.
