---
title: "Warship Activity"
data_id: "warship-activity"
names: ["warship activity modifier", "escort ships", "increased presence"]
---
{% assign s = site.data.rules.data.modifiers %}**Warship Activity** is an assignment modifier in *UBOAT* that sends more enemy warships into the target area. It does not come with assignments of Easy difficulty.

## What it changes

| | Medium | Hard |
|---|---|---|
| Extra groups at the start of a patrol | {{ s.ship_start[0] }} | {{ s.ship_start[1] }} |
| Time between further groups | {{ s.ship_hours[0] }} hours | {{ s.ship_hours[1] }} hours |
{: .data}

The groups at the start are only added on a [patrol](/assignments/patrol/), and are spread over the patrol area. The further groups begin one day after the start of the assignment and sail to the area from the nearest place where enemy warships come from. No more are sent once the goal of the assignment is reached.

There is no extra pay for the modifier.
