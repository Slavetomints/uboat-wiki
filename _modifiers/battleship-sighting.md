---
title: "Battleship sighting"
data_id: "battleship-sighting"
names: ["battleship modifier", "battleship was recently seen"]
---
{% assign s = site.data.rules.data.modifiers %}A **battleship sighting** is an assignment modifier in *UBOAT* that puts an enemy battleship in the target area. The briefing says that the battleship was recently seen in this area and gives its name.

## What it changes

On a [patrol](/assignments/patrol/) the battleship sails around in the patrol squares. On a [port attack](/assignments/port-attack/) it lies in the port that is attacked. The modifier is not used with other assignments.

The battleship belongs to a group of warships. If the group has fewer than {{ s.group }} ships, it is filled up with destroyers of the same country, as long as that country has any left.

There is no extra pay for the modifier. Sinking the battleship gives the normal reward for the ship, which is listed in [Ships](/ships/).
