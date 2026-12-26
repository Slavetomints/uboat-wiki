---
title: "Officer's bunk"
data_id: officers-bunk
names: [bed, sleep, rest, energy]
---
{% assign s = page.data_id | find_row: "stations" %}{% assign fx = site.data.station_rules.data %}{% assign rules = site.data.rules.data %}
An **officer's bunk** is a bed where an officer sleeps to get energy back. Every boat has four of them.

## Rest

Officers lose energy while they work and get it back by sleeping. An officer who does not have full energy can be sent to bed at any time. {{ "coffee" | ref: "supplies" }} gives {{ rules.coffee_energy_percent }}% energy without sleep.

On the Type VII boats the skipper has a [bunk](/stations/skippers-bunk/) of their own. The Type II boats have none, so there the skipper sleeps in one of the officer's bunks.

How long an officer can work, and what tiredness does, is on [Energy and rest](/how-it-works/energy/).
