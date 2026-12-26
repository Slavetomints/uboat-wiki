---
title: Torpedo damage calculator
order: 1
calc: torpedo
uses: [ships, torpedoes, maintained, check_m]
gives: Hits needed, chance to sink and how long it takes
names: [hits to sink, how many torpedoes, sink chance]
description: "UBOAT torpedo damage calculator: how many torpedoes a ship takes, the chance it sinks, how long it takes to go down and how often a torpedo fails."
sources: { How it is worked out: [data, code, sums], Failures: [data, code, sums], One hit amidships: [sums], Ships left out: [data] }
---
## How it is worked out

This is an estimate. The game gives every hit a random strength and floods a ship room by room, so there is no fixed number of hits. For each ship, 500 attacks were run for every setting on this page, for six hours of game time each, with the game's own rooms, doors, bulkheads and flooding speeds.

- One hit does 7 × (1 + a²) × (1.2 + 1.9 × b²) damage, with a and b random from 0 to 1. The damage is shared between the rooms inside the blast.
- Damage over 0.05 opens the hull, and water comes in at 750 kg a second for every point above that. Quick sinking physics makes that ten times faster.
- A ship is counted as sunk when it has taken on 81% of the water it can float with.

All torpedoes do the same damage, so the torpedo you pick only changes how often one fails. The runs leave out the ship leaning over, the hull breaking in two and armoured fittings. The results have not been checked in the running game yet.

## Failures

On the impact setting the chance comes from the torpedo flaws setting, the angle and maintenance. Between the good and the bad angle each torpedo gets its own random limit, so the calculator uses a share of both chances. On the magnetic setting it adds up going off early as it arms, going off early on the way, and failing under the ship.

Sinks counting failures is the chance for each number of hits, times the chance that exactly that many torpedoes work.

## One hit amidships

{% assign l = site.data.calc.data.ships | sort: "name" %}<div class="scroll"><table class="data sortable"><thead><tr><th>Ship</th><th class="n">Sinks, Realistic</th><th class="n">Minutes, Realistic</th><th class="n">Sinks, Quick</th><th class="n">Minutes, Quick</th></tr></thead><tbody>
{% for s in l %}{% if s.hits %}{% assign a = s.hits.realistic.middle[0] %}{% assign b = s.hits.quick.middle[0] %}<tr><td>{{ s.id | ref: "ships" }}</td><td class="n" data-v="{{ a[0] }}">{{ a[0] }}%</td><td class="n">{{ a[1] }}</td><td class="n" data-v="{{ b[0] }}">{{ b[0] }}%</td><td class="n">{{ b[1] }}</td></tr>
{% endif %}{% endfor %}</tbody></table></div>

## Ships left out

The game files have no usable room layout or weight for these, so there is nothing to work it out from.

{% for s in l %}{% unless s.hits %}- {{ s.id | ref: "ships" }}
{% endunless %}{% endfor %}
