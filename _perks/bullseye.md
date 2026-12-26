---
title: "Bullseye"
data_id: "bullseye"
---
{% assign p = page.data_id | find_row: "perks" %}{% assign d = p.does %}## Effect

The skill works while the leader is at a periscope or the UZO. Aiming at a target takes effect {{ d.aim }}% faster, and the view is {{ d.steady }}% steadier. Both add to the effect of the leader skill {{ "focus" | ref: "crew" }}.
