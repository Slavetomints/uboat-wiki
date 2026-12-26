---
title: "Port attack"
data_id: "port-attack"
order: 5
names: ["mission"]
---
{% assign g = site.data.walk.data.asg %}{% assign a = page.data_id | find_row: "assignments" %}Sneak into an enemy port and sink {{ a.sinks }} ships of corvette size or larger.

## Unlocking it

- The skipper needs the {{ "daredevil" | ref: "perks" }} skill.
- The port needs its Aerial reconnaissance project finished. They are on [Headquarters](/headquarters/).
- It is always a hard assignment, so only the last row of the pay table applies.

## What counts

- The order says corvette-sized or larger, but the game counts anything you sink that is not on your side.
- A battleship counts as two.
- Being detected fails "Stay undetected", but the mission goes on.
- It is done once you get out of the area.
