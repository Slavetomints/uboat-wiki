---
title: Gunnery
names: [deck gun, flak, shooting, accuracy, anti-aircraft]
description: "How guns work in UBOAT: how accuracy builds up, what changing target costs, what a gunner does and who hears you fire."
sources: { Accuracy: [code], When a gun can fire: [code], Who notices: [code] }
---
{% assign rules = site.data.rules.data %}
**Gunnery** covers how guns are aimed and fired in <i>UBOAT</i>, by the crew of the player and by enemy ships. The guns are listed on [Guns](/guns/) and their shells on [Ammunition](/supplies/ammunition/). The [Deck gun and flak calculator](/calculators/deck-gun-and-flak/) works out how many hits a target takes.

## Accuracy

A gun crew needs time to find the range. The first shots at a new target spread wide, and each one after that lands closer.

- The crew of the U-boat starts at {{ rules.gun_start_percent }}% accuracy on a new target and gets better with every shot. The gunners of other ships start at {{ rules.gun_start_enemy_percent }}%.
- Changing to another target leaves {{ rules.gun_keep_percent }}% of the accuracy reached so far, but never less than the start.
- Shots at a target the crew cannot see spread wider.
- {{ "gunner" | ref: "crew" }} makes the spread smaller.

The player can also aim a gun in first person. There is no spread then, only the recoil of the gun.

## When a gun can fire

Four rules decide whether the crew can use a gun:

- The boat has to be on the surface. An order to dive stops the guns at once.
- The target has to be inside the range on the gun's page.
- A submarine deeper than {{ rules.gun_deep_m }} m cannot be shot at.
- Against aircraft the crew picks anti-aircraft shells if there are any on board.

## Who notices

Gunfire is loud. When the boat fires, ships within {{ rules.gun_heard_km }} km that have not found it yet get a rough idea of where it is. What they do with that is on [Being found](/how-it-works/being-found/).

## See also

- [Guns](/guns/)
- [Ammunition](/supplies/)
