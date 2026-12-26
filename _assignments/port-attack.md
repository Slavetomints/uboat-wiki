---
title: "Port attack"
data_id: "port-attack"
order: 5
names: ["mission"]
---
{% assign g = site.data.walk.data.asg %}{% assign a = page.data_id | find_row: "assignments" %}{% assign rules = site.data.rules.data %}
**Port attack** is an assignment in <i>UBOAT</i> in which the boat enters an enemy port and sinks {{ a.sinks }} ships there. It is always a hard assignment, so only the last row of the pay table applies to it.

## Unlocking

Two things are needed before headquarters gives out the assignment. The skipper has to have the skill {{ "daredevil" | ref: "perks" }}, and the Aerial reconnaissance project for the port has to be finished. The projects are listed on [Headquarters](/headquarters/).

## Course

The orders ask for ships of corvette size or larger. In fact the game counts every ship sunk there that is not on the side of the player, and a battleship counts as two. Being detected fails the goal to stay undetected, but the assignment goes on. It is complete once the ships are sunk and the boat has left the area.
