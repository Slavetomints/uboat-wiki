---
title: "Aircraft Activity"
data_id: "aircraft-activity"
names: ["aircraft activity modifier", "increased activity of enemy aircraft"]
---
{% assign s = site.data.rules.data.modifiers %}**Aircraft Activity** is an assignment modifier in *UBOAT* that sends more enemy aircraft over the target area. It does not come with assignments of Easy difficulty.

## What it changes

One day after the start of the assignment the first extra aircraft are sent. After that, more follow at a fixed interval: every {{ s.plane_hours[0] }} hours on Medium and every {{ s.plane_hours[1] }} hours on Hard. They patrol the target area. No more are sent once the goal of the assignment is reached.

They come from the nearest enemy base that has air patrols, and are not limited by the number of aircraft that are already in the air. There is no extra pay for the modifier.
