---
title: "Toilet"
data_id: toilet
names: [WC, head, bathroom]
---
{% assign s = page.data_id | find_row: "stations" %}{% assign fx = site.data.station_rules.data %}{% assign rules = site.data.rules.data %}
The **toilet** is used by the crew, and cleaning it is one of the punishments the player can give.

## Use by the crew

Sailors and officers who are off duty go to the toilet by themselves, one at a time. Nobody goes when the boat is deeper than {{ rules.toilet_depth | round }} m or while the crew is on alert. Going without does not raise stress and does not lower discipline.

The Type VII boats have two toilets, one next to the galley and one next to the officers' quarters. The Type II boats have a single one in the engine room.

## Punishment

When a sailor has broken the rules, the player can order that sailor to clean the toilets. This gives {{ rules.toilet_percent }}% discipline. The other punishments and their effects are on [Stress and discipline](/how-it-works/stress-and-discipline/#getting-discipline-back).
