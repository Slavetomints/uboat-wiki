---
title: "A Matter of Survival"
data_id: "a-matter-of-survival"
---
{% assign p = page.data_id | find_row: "perks" %}{% assign d = p.does %}## Effect

An engineer with this skill does every repair {{ d.repair }}% faster. The speed of the officer's other work does not change.
