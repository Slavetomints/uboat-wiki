---
title: "Daredevil"
data_id: "daredevil"
---
{% assign p = page.data_id | find_row: "perks" %}{% assign d = p.does %}## In numbers

It unlocks {{ "port-attack" | ref: "assignments", "port attacks" }}. Only hard assignments can be one, and the port needs its Aerial reconnaissance project first.

<table class="data"><thead><tr><th>Mission types</th><th class="n">Chance</th></tr></thead><tbody><tr><td>Varied</td><td class="n">{{ d.odds[0] }}%</td></tr><tr><td>Mostly routine</td><td class="n">{{ d.odds[1] }}%</td></tr><tr><td>Routine</td><td class="n">{{ d.odds[2] }}%</td></tr></tbody></table>
