---
title: G7a torpedo (T1)
model: T1
data_ids: [g7a-torpedo-t1-pi1, g7a-torpedo-t1-pi1-1, g7a-torpedo-t1-pi3, g7a-torpedo-t1-pi3-fat, g7a-torpedo-t1-pi3-lut]
names: [T1, G7a, steam torpedo]
description: "G7a (T1) torpedo in UBOAT: three speed settings, five versions, prices, impact angles and early explosions."
---
The G7a is the steam-powered torpedo. You choose one of three speeds, and the slower it runs the further it goes.

{% assign rules = site.data.rules.data %}FAT and LUT versions run straight for the distance you set, then turn back and forth until they hit something or run out. You can set {{ rules.pattern_from | num }} to {{ rules.pattern_to | num }} m.

<div class="scroll"><table class="data"><thead><tr><th>Version</th><th class="n">Before the first turn back</th><th class="n">Each leg after that</th><th class="n">Between legs</th></tr></thead><tbody>
<tr><td>FAT</td><td class="n">{{ rules.fat.first }} m</td><td class="n">{{ rules.fat.leg | num }} m</td><td class="n">{{ rules.fat.apart }} m</td></tr>
<tr><td>LUT</td><td class="n">{{ rules.lut.first }} m</td><td class="n">{{ rules.lut.leg }} m</td><td class="n">{{ rules.lut.apart }} m</td></tr></tbody></table></div>

FAT legs follow the course the torpedo was on. A LUT first turns to the angle you set.
