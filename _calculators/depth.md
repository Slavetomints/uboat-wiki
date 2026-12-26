---
title: Depth calculator
order: 15
calc: depth
uses: [flood]
gives: What a depth does to your boat, and which depth charges still reach you
names: [crush depth, test depth, dive, safe depth, implode]
description: "UBOAT depth calculator: crush depth on your gauge, the chance of leaks from pressure and which depth charges reach you."
sources: { Hull limit: [data, code, sums], Leaks from pressure: [data, code, sums], Depth charges: [data, code, sums] }
---
{% assign f = site.data.calc.data.flood %}
## Hull limit

<div class="scroll"><table class="data"><thead><tr><th>Boat</th><th class="n">Hull fails below, on your gauge</th><th class="n">Leaks start at about</th></tr></thead><tbody>
{% for b in f.boats %}<tr><td>{{ b.id | ref: "boats" }}</td><td class="n">{{ b.gauge }} m</td><td class="n">{{ b.leaks_from }} m</td></tr>
{% endfor %}</tbody></table></div>

The limit in the game files is a round number, measured from a point below the deck. The gauge shows the depth of the deck, so it reads a little less. You have {{ f.crush_seconds }} seconds to come back up.

## Leaks from pressure

Pipes, hatches, torpedo tubes and the trim pump are each built for a set pressure. Below that they can break on their own. Every {{ f.tick | num }} seconds each part has this chance:

<p class="formula">chance = ((pressure - rating) × {{ f.scale }} × (1 - toughness))³</p>

- Pressure is 1 atm at the surface and 1 more for every 10 m.
- Ratings are 12 atm for Type II pipes and hatches and 15 atm for the rest.
- Toughness is 0.7 for pipes and hatches, and 0.8 for tubes and the pump.
- A pipe or hatch leaks after one break. Tubes and the pump lose 1 health.
- An engineer or radioman at the command station lowers the chance, as the {{ "thrifty" | ref: "crew" }} page shows. The calculator leaves that out.

Damaged parts can also have a hidden fault that breaks them at a depth you can't know.

## Depth charges

A charge reaches its deepest setting plus its blast radius, which grows with depth. The scale on [Diving deep](/how-it-works/diving-deep/) shows the same thing.
