---
title: Deck gun and flak calculator
order: 9
calc: guns
uses: [guns, ships]
gives: Shells and time it takes to sink a ship or bring down an aircraft
names: [deck gun calculator, shells to sink, flak, anti-aircraft, "88"]
description: "UBOAT deck gun and flak calculator: how many 8.8 cm shells sink each ship, how long that takes, and how many 2 cm hits bring down each aircraft."
sources: { Ships: [data, code, sums], Aircraft: [data, code, sums] }
---
{% assign g = site.data.calc.data.guns %}
## Ships

These are estimates. Each ship was shelled 100 times in a copy of the game's damage and flooding rules, one hit every {{ g.reload | round }} seconds, for up to 4 hours.

- An AP shell does {{ g.shells[0].damage }} damage and an HE shell {{ g.shells[1].damage }}, times a random 1 to 2. Hull hits count for 25% of that on Realistic sinking physics and 35% on Quick.
- The damage is shared between the compartments around the hit. A compartment starts to leak after 0.05 damage.
- A hole only lets water in once it is under water. High hits do little until the ship has settled.
- The crew aims at random parts of the ship above the water. To hit the waterline, aim the gun yourself.
- The crew repairs holes less than 20 cm in radius, until they abandon ship.

Fires, exploding cargo, list and the hull breaking in two are left out. They make ships sink sooner, and HE starts more fires. The time to fire uses the gun's own reload time, without crew bonuses.

## Aircraft

An aircraft goes down when either wing is out of health. A wing has {{ g.wing }}.

- A 2 cm HE shell does {{ g.small[0].damage }} damage and an AP shell {{ g.small[1].damage }}, times a random 1 to 2
{% assign soft = g.planes | where: "guard", 0.2 %}- {% for x in soft %}{% unless forloop.first %}{% if forloop.last %} and {% else %}, {% endif %}{% endunless %}{{ x.name }}{% endfor %} take 5 times the damage
- Near misses count too. The damage falls quickly with distance and stops at {{ g.small[0].radius | round }} m for HE and {{ g.small[1].radius }} m for AP.
- When the crew aims, only one round in {{ g.flak[0].every }} from the MG C30 and one in {{ g.flak[1].every }} from the MG C38 Twin is a real shell. The rest are only sound and flash. When you aim the gun yourself, every round is real.

The results have not been checked in the running game yet.
