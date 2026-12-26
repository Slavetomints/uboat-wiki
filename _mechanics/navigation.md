---
title: Navigation
names: [position, lost, navigation table, map]
description: "Navigation quality in UBOAT: when it drops, when you can get lost and who can raise it above 100%."
sources: { All: [data, code] }
---
{% assign rules = site.data.rules.data %}
## Navigation quality

It drops when nobody is at the navigation table and you are away from land. Below {{ rules.lost_from_percent }}% the game calls it low accuracy.

At 0% there is a {{ rules.lost_chance_percent }}% chance to get lost for each km you travel.

## Raising it

Put an officer at the navigation table. A {{ "navigator" | ref: "crew" }} can bring it up to {{ rules.navigator_percent }}% instead of 100%. Finding your position goes faster near land.
