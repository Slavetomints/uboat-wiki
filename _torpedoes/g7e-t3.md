---
title: "G7e torpedo (T3)"
model: "T3"
data_ids: ["g7e-torpedo-t3-pi2", "g7e-torpedo-t3-pi2-fat", "g7e-torpedo-t3-pi2-lut", "g7e-torpedo-t3-pi2-prototype"]
names: ["T3", "G7e"]
description: "G7e (T3) electric torpedo in UBOAT: speed, range, versions, prices, impact angles and early explosions."
---
The T3 is the longer-ranged electric torpedo, with the Pi2 pistol. It has one speed.

{% assign rules = site.data.rules.data %}FAT and LUT versions run straight for the distance you set, then turn back and forth until they hit something or run out. You can set {{ rules.pattern_from | num }} to {{ rules.pattern_to | num }} m.

<div class="scroll"><table class="data"><thead><tr><th>Version</th><th class="n">Before the first turn back</th><th class="n">Each leg after that</th><th class="n">Between legs</th></tr></thead><tbody>
<tr><td>FAT</td><td class="n">{{ rules.fat.first }} m</td><td class="n">{{ rules.fat.leg | num }} m</td><td class="n">{{ rules.fat.apart }} m</td></tr>
<tr><td>LUT</td><td class="n">{{ rules.lut.first }} m</td><td class="n">{{ rules.lut.leg }} m</td><td class="n">{{ rules.lut.apart }} m</td></tr></tbody></table></div>

FAT legs follow the course the torpedo was on. A LUT first turns to the angle you set.
