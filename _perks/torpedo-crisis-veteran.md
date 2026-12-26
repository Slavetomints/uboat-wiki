---
title: "Torpedo Crisis Veteran"
data_id: "torpedo-crisis-veteran"
---
{% assign p = page.data_id | find_row: "perks" %}{% assign d = p.does %}## In numbers

Torpedoes this officer maintains have {{ d.duds | abs }}% fewer duds. Every chance is on [Torpedo duds](/how-it-works/torpedo-duds/).
