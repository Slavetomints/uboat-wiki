---
title: "Toilet"
data_id: toilet
names: [WC, head, bathroom]
---
{% assign s = page.data_id | find_row: "stations" %}{% assign fx = site.data.station_rules.data %}{% assign rules = site.data.rules.data %}
The **toilet** is used by the crew, and cleaning it is one of the punishments the player can give.

## Punishment

When a sailor has broken the rules, the player can order that sailor to clean the toilets. This gives {{ rules.toilet_percent }}% discipline. The other punishments and their effects are on [Stress and discipline](/how-it-works/stress-and-discipline/#getting-discipline-back).
