---
title: Gunnery
names: [deck gun, flak, shooting, accuracy, anti-aircraft]
description: "How guns work in UBOAT: how accuracy builds up, what changing target costs, what a gunner does and who hears you fire."
sources: { Accuracy: [code], When a gun can fire: [code], Who notices: [code] }
---
{% assign rules = site.data.rules.data %}
## Accuracy

- Your crew starts at {{ rules.gun_start_percent }}% accuracy on a new target and gets better with every shot. Other ships start at {{ rules.gun_start_enemy_percent }}%.
- Changing target leaves {{ rules.gun_keep_percent }}% of the accuracy you had, but never less than the start.
- Shots at a target the crew cannot see spread wider.
- {{ "gunner" | ref: "crew" }} makes the spread smaller.

When you aim the gun yourself there is no spread, only recoil.

## When a gun can fire

- The boat has to be on the surface. An order to dive stops the guns at once.
- The target has to be inside the range on the gun's page.
- A submarine deeper than {{ rules.gun_deep_m }} m cannot be shot at.
- Against aircraft the crew picks anti-aircraft shells if there are any on board.

## Who notices

Ships within {{ rules.gun_heard_km }} km that have not found you yet get a rough idea of where you are when you fire.

## See also

- [Guns](/guns/)
- [Ammunition](/supplies/)
