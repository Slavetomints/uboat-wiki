---
title: "G7es \"Zaunkönig\" torpedo (T5)"
model: "T5"
data_ids: ["g7es-zaunkonig-torpedo-t5-pi4", "g7es-zaunkonig-torpedo-t5-pi4-prototype"]
names: ["T5", "Zaunkönig", "Zaunkonig", "acoustic torpedo", "homing torpedo", "GNAT"]
description: "G7es Zaunkönig (T5) homing torpedo in UBOAT: speed, range, price, impact angles and early explosions."
---
{% assign rules = site.data.rules.data %}The T5 steers towards propeller noise. It has one speed.

## What it hears

<table class="data"><thead><tr><th class="n">Target speed</th><th class="n">Warship</th><th class="n">Any other ship</th></tr></thead><tbody>
{% for h in rules.homing %}<tr><td class="n">{{ h.kn }} knots</td><td class="n">{{ h.escort | round | num }} m</td><td class="n">{{ h.other | round | num }} m</td></tr>
{% endfor %}</tbody></table>

- The game's text says it is most sensitive to merchant ships. The game files say the opposite.
- A slow ship is heard from further away than a fast one. Below {{ rules.homing_min_kn }} knots it hears nothing.
- It starts to steer {{ rules.homing_wait }} seconds after launch and only hears ships in front of it.
- It does not tell friend from enemy, and your own boat counts as a ship.
