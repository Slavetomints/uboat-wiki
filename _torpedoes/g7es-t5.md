---
title: "G7es \"Zaunkönig\" torpedo (T5)"
model: "T5"
names: ["T5", "Zaunkönig", "Zaunkonig", "acoustic torpedo", "homing torpedo", "GNAT"]
description: "G7es Zaunkönig (T5) homing torpedo in UBOAT: speed, range, price, impact angles and early explosions."
---
{% assign rules = site.data.rules.data %}{% assign all = site.data.torpedoes.data | where: "model", page.model %}{% assign t = all[0] %}{% assign fast = t.settings | sort: "speed_kn" | last %}{% assign far = t.settings | sort: "range" | last %}The **G7es "Zaunkönig" (T5)** is a homing torpedo in *UBOAT*. It steers towards the sound of propellers and runs {{ far.range | num }} m at its single speed of {{ far.speed_kn }} knots.

## Homing

The torpedo starts to steer {{ rules.homing_wait }} seconds after launch and only hears ships in front of it. How far away it hears one depends on the kind of ship and on its speed. Warships are heard from further away than other ships, and slow ships from further away than fast ones. A ship below {{ rules.homing_min_kn }} knots is not heard at all.

<table class="data"><thead><tr><th class="n">Target speed</th><th class="n">Warship</th><th class="n">Any other ship</th></tr></thead><tbody>
{% for h in rules.homing %}<tr><td class="n">{{ h.kn }} knots</td><td class="n">{{ h.escort | round | num }} m</td><td class="n">{{ h.other | round | num }} m</td></tr>
{% endfor %}</tbody></table>

The description in the game says that the torpedo is most sensitive to merchant ships, which is the reverse of the values in the game files.

The torpedo does not tell friend from enemy. The U-boat that fired it counts as a ship like any other.
