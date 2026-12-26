---
title: "Silent Run"
data_id: "silent-run"
---
{% assign p = page.data_id | find_row: "perks" %}{% assign d = p.does %}## Effect

The noise made by the crew is {{ d.noise | abs }}% lower while a leader with this skill is at the command station. The noise of the engines stays the same. How noise gives a U-boat away is described in [Being found](/how-it-works/being-found/).
