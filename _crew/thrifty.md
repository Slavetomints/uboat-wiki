---
title: "Mechanic"
data_id: "thrifty"
names: ["Thrifty"]
sources: {"Lead": ["text", "code"], "All": ["data", "code"]}
---
A major repair that used up a replacement part gives scrap back. A {{ "salvager" | ref: "crew" }} turns scrap into new parts.

## At the command station

Sailors with this officer guard the boat's devices better than those of other engineers and radiomen. Damage from sea pressure becomes less likely. For blasts the same number works the other way round, and devices take more damage. This comes from the game's code and has not been checked in the running game.

<div class="scroll"><table class="data"><thead><tr><th class="n">Extra sailors</th><th>Sea pressure, Mechanic</th><th>Sea pressure, other engineers and radiomen</th><th>Blasts, Mechanic</th><th>Blasts, others</th></tr></thead><tbody>{% for g in site.data.station_rules.data.guard %}<tr><td class="n">{{ g.sailors }}</td><td>{{ g.sea_mechanic | round }}% less likely</td><td>{{ g.sea | round }}% less likely</td><td>{{ g.blast_mechanic | round }}% more damage</td><td>{{ g.blast | round }}% more damage</td></tr>{% endfor %}</tbody></table></div>

See [Command station](/stations/command-station/).
