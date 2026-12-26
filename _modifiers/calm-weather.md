---
title: "Calm weather"
data_id: "calm-weather"
names: ["calm modifier", "weather is expected to be calm"]
---
{% assign s = site.data.rules.data.modifiers %}**Calm weather** is an assignment modifier in *UBOAT* that lowers the wind speed by up to {{ s.wind_down }}% during an assignment.

## What it changes

The change is not constant. It rises and falls over time, and at some moments it is zero. It builds up over the first {{ s.build_up_hours }} hours of the assignment and applies wherever the boat is, not only in the target area. It fades in the same way after the assignment ends.
