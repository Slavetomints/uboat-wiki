---
title: "Silent Run"
data_id: "silent-run"
---
{% assign p = page.data_id | find_row: "perks" %}{% assign d = p.does %}## In numbers

Crew noise is {{ d.noise | abs }}% lower while the leader is at the command station. It has no effect on engine noise. What enemies hear is on [Being found](/how-it-works/being-found/).
