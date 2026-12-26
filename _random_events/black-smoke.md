---
title: "Black smoke"
data_id: "black-smoke"
names: ["diesel engines smoke", "engine strain", "smoking engines"]
---
{% assign ev = site.data.rules.data.events %}**Black smoke** is a random event in *UBOAT* in which the {{ "diesel-engines" | ref: "stations" }} start to smoke because they have been run too hard. Unlike the other random events, it depends on how the player runs the boat.

## When it happens

The two fastest gears strain the engines. The strain builds up over several hours and goes down again in the slower gears. The event is as likely as the strain is high, so it never happens on a boat that has kept to the slower gears. With fully strained engines it is far more likely than any other event.

## What it does

The engines smoke until the boat docks. On a boat without {{ "lubricant" | ref: "supplies" }} the smoke can be seen {{ site.data.rules.data.smoke_dry_times }} times as easily. One unit of lubricant on the shelf of the engines lasts {{ site.data.rules.data.lubricant_minutes }} minutes of running.

There is no repair at sea. What smoke does to the distance at which ships see the boat is described in [Being found](/how-it-works/being-found/).
