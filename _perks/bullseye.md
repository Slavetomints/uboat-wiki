---
title: "Bullseye"
data_id: "bullseye"
---
{% assign p = page.data_id | find_row: "perks" %}{% assign d = p.does %}## In numbers

It works while the leader is at a periscope or the UZO.

- Aiming is {{ d.aim }}% faster.
- The view is {{ d.steady }}% steadier.

It adds to {{ "focus" | ref: "crew" }}.
