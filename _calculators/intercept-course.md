---
title: Intercept course calculator
order: 10
calc: intercept
uses: []
gives: The course to steer to meet a ship, and when you get there
names: [intercept, interception, collision course, meeting point]
description: "UBOAT intercept calculator: the course to steer to meet a moving ship, the time it takes and the slowest speed that still works."
sources: { How it is worked out: [sums] }
---
## How it is worked out

You and the target have to be at the same place at the same time. That gives one equation for the time.

(own speed² − target speed²) × time² − 2 × closing part × time − distance² = 0

The closing part is distance × target speed × cos(angle between the target's course and the line from you to it).

If you are slower than the target you can only meet it when it is coming towards you, and only above a lowest speed: target speed × sin(angle on the bow).

Bearings and courses count clockwise from north, as on the map. To get in front of a ship for a shot, aim for a point further along its course. The [Torpedo aiming calculator](/calculators/torpedo-aiming/) takes over from there.
