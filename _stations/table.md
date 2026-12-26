---
title: "Table"
data_id: table
names: [cards, playing cards, morale]
---
{% assign s = page.data_id | find_row: "stations" %}{% assign fx = site.data.station_rules.data %}{% assign rules = site.data.rules.data %}
The **table** is a place in the living quarters. An officer can play cards here with the sailors to raise discipline.

## Playing cards

An officer who is sent to the table plays with the sailors there, and discipline rises for as long as they play. The officer stops when discipline is nearly full. How much a game gives, and the other ways to raise discipline, are on [Stress and discipline](/how-it-works/stress-and-discipline/#getting-discipline-back).
