---
title: "Salvager"
data_id: "salvager"
sources: {"Lead": ["text", "code"], "All": ["data", "code"]}
---
{% assign rules = site.data.rules.data %}
{{ rules.scrap_per_part }} scrap makes 1 {{ "replacement-parts" | ref: "supplies", "replacement part" }}. Scrap comes from the {{ "thrifty" | ref: "crew" }} skill.
