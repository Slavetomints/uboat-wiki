---
title: "Remote Patrols Experience"
data_id: "remote-patrols-experience"
---
{% assign p = page.data_id | find_row: "perks" %}{% assign d = p.does %}## Effect

The skill works while the radioman is at the radio or the hydrophone.

<table class="data"><thead><tr><th>Station</th><th>Value</th><th class="n">Change</th></tr></thead><tbody><tr><td>Radio</td><td>Range</td><td class="n">+{{ d.radio }}%</td></tr><tr><td>Hydrophone</td><td>Range for groups of ships</td><td class="n">+{{ d.range }}%</td></tr><tr><td>Hydrophone</td><td>Loudness of propellers</td><td class="n">+{{ d.loud }}%</td></tr><tr><td>Hydrophone</td><td>Background noise</td><td class="n">−{{ d.background | abs }}%</td></tr></tbody></table>
