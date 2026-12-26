---
title: "Experimental Torpedoes"
data_id: "experimental-torpedoes"
names: ["prototype torpedoes", "torpedo test", "T3 prototype", "T5 prototype"]
---
{% assign s = site.data.rules.data.modifiers %}**Experimental Torpedoes** is an assignment modifier in *UBOAT* in which the boat takes {{ s.test_loaded }} prototype torpedoes on board and tests them in action.

## When it happens

Headquarters must have an unfinished project for a torpedo that has a prototype. There are two prototypes: the {{ "g7e-torpedo-t3-pi2-prototype" | ref: "torpedoes" }} and the {{ "g7es-zaunkonig-torpedo-t5-pi4-prototype" | ref: "torpedoes" }}.

## Walkthrough

1. Make room for {{ s.test_loaded }} torpedoes in the torpedo storage. The torpedo tubes do not count. The boat cannot leave port until all of them are on board.
2. Hit ships with {{ s.test_hits }} of the prototypes.
3. Finish the assignment.

## Rewards

The modifier pays <span class="cash">{{ s.test_pay | num }}</span>. All projects at headquarters that develop or produce this torpedo run twice as fast from then on. The code of this build gives this reward whenever the assignment is completed, even without the {{ s.test_hits }} hits.
