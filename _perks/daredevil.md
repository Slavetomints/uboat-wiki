---
title: "Daredevil"
data_id: "daredevil"
---
{% assign p = page.data_id | find_row: "perks" %}{% assign d = p.does %}## Effect

The skill unlocks a type of assignment, the {{ "port-attack" | ref: "assignments", "port attack" }}. Headquarters only gives a port attack as a hard assignment, and only against a port whose aerial reconnaissance project is finished. The chance depends on the {{ "mission-types" | ref: "settings" }} setting.

<table class="data"><thead><tr><th>Mission types</th><th class="n">Chance</th></tr></thead><tbody><tr><td>Varied</td><td class="n">{{ d.odds[0] }}%</td></tr><tr><td>Mostly routine</td><td class="n">{{ d.odds[1] }}%</td></tr><tr><td>Routine</td><td class="n">{{ d.odds[2] }}%</td></tr></tbody></table>
