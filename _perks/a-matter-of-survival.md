---
title: "A Matter of Survival"
data_id: "a-matter-of-survival"
---
{% assign p = page.data_id | find_row: "perks" %}{% assign d = p.does %}## In numbers

Repairs go {{ d.repair }}% faster. Other work stays the same.
