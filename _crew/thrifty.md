---
title: "Mechanic"
data_id: "thrifty"
names: ["Thrifty"]
sources: {"Lead": ["text", "code"], "All": ["data", "code"]}
---
{% assign rules = site.data.rules.data %}{% assign fx = site.data.station_rules.data %}
Major repairs use up a {{ "replacement-parts" | ref: "supplies", "replacement part" }}. When this officer finishes such a repair, some scrap is left over. An officer with the skill {{ "salvager" | ref: "crew" }} can turn scrap into new parts.

## At the command station

Sailors who come to the [command station](/stations/command-station/) with this officer guard the devices of the boat better than those of other engineers and radiomen. Damage from sea pressure becomes less likely. For explosions the same number works the other way round, and devices take more damage. This was read from the game's code and has not been tested in the running game.

<div class="scroll"><table class="data"><thead><tr><th class="n">Extra sailors</th><th>Sea pressure, Mechanic</th><th>Sea pressure, other engineers and radiomen</th><th>Explosions, Mechanic</th><th>Explosions, others</th></tr></thead><tbody>{% for g in fx.guard %}<tr><td class="n">{{ g.sailors }}</td><td>{{ g.sea_mechanic | round }}% less likely</td><td>{{ g.sea | round }}% less likely</td><td>{{ g.blast_mechanic | round }}% more damage</td><td>{{ g.blast | round }}% more damage</td></tr>{% endfor %}</tbody></table></div>
