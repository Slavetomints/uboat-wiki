---
title: "Cook"
data_id: "cook"
sources: {"Lead": ["text", "code"], "All": ["data", "code"]}
---
{% assign rules = site.data.rules.data %}{% assign fx = site.data.station_rules.data %}
The officer can work as the cook in the [galley](/stations/galley/), a job that is otherwise only open to sailors. While the officer cooks, discipline rises further than with a sailor at the stove. Without any cook the crew uses up to {{ fx.cook_waste | round }}% more food and discipline falls.

The officer cannot cook while the alarm is on. The kinds of food are listed on [Food](/supplies/food/).
