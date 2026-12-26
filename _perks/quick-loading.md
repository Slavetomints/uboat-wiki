---
title: "Quick Loading"
data_id: "quick-loading"
---
{% assign p = page.data_id | find_row: "perks" %}{% assign d = p.does %}## Effect

An engineer with this skill loads torpedoes and mines {{ d.loading }}% faster. The effect multiplies with that of {{ "torpedo-mechanic" | ref: "crew" }}, a skill that makes the same work {{ d.mechanic }}% faster.
