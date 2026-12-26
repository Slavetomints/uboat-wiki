---
title: "Quick Loading"
data_id: "quick-loading"
---
{% assign p = page.data_id | find_row: "perks" %}{% assign d = p.does %}## In numbers

Loading goes {{ d.loading }}% faster. It multiplies with {{ "torpedo-mechanic" | ref: "crew" }}, which gives {{ d.mechanic }}%.
