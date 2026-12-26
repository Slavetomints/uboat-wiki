---
title: "Power distribution board"
data_id: power-distribution-board
names: [fuse box, electricity, switchboard, power]
---
{% assign s = page.data_id | find_row: "stations" %}{% assign fx = site.data.station_rules.data %}{% assign rules = site.data.rules.data %}
A **power distribution board** passes electric power from the battery on to the rooms of the boat.

## Switches

The board has a switch for each room it feeds. Switching off a room turns off the lights and the devices in it.

When a board breaks, every room it feeds is without power until it is repaired. The boards also stop working when the battery is empty.

## Rooms

The Type II boats have one board for the whole boat. The Type VII boats have two, which split the boat in a front and a rear part. The conning tower and the control room belong to the front.

| U-boat | Board in | Feeds |
|---|---|---|
| Type II | Control Room | Bow Torpedo Room, Control Room, Conning Tower, Engine Room |
| Type VII | Battery Room no. 2 | Bow Torpedo Room, Battery Room no. 2, Control Room, Conning Tower |
| Type VII | Battery Room no. 1 | Battery Room no. 1, Galley, Engine Room, Stern Torpedo Room |
