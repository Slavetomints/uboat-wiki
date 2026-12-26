---
title: "Torpedo calculator"
data_id: torpedo-calculator
names: [TDC, torpedo data computer, Vorhaltrechner]
---
{% assign s = page.data_id | find_row: "stations" %}{% assign fx = site.data.station_rules.data %}{% assign rules = site.data.rules.data %}
The **torpedo calculator** is the machine in the conning tower that works out the course a torpedo has to take to hit a moving ship.

## Use

It takes five things about the target: its direction, distance, speed, length and angle on the bow, which is the angle between the course of the target and the line to the boat. From these and the speed of the torpedo it works out the gyro angle, the course the torpedo turns to after launch. The result goes to the [gyro angle receivers](/stations/gyro-angle-receivers/) in the torpedo rooms.

In first person the player sets the dials by hand. When an officer aims at the [attack periscope](/stations/attack-periscope/), the first extra sailor works the calculator. The [Torpedo aiming calculator](/calculators/torpedo-aiming/) does the same sums.

The direction of the target can follow the periscope or the [targeting sight](/stations/targeting-sight/) by itself. The [torpedo fire control boxes](/stations/torpedo-fire-control-boxes/) decide which of them it follows.
