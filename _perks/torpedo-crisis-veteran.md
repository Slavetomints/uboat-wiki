---
title: "Torpedo Crisis Veteran"
data_id: "torpedo-crisis-veteran"
---
{% assign p = page.data_id | find_row: "perks" %}{% assign d = p.does %}## Effect

Torpedoes maintained by an engineer with this skill have {{ d.duds | abs }}% fewer duds. The chances with and without it are listed in [Torpedo duds](/how-it-works/torpedo-duds/).
