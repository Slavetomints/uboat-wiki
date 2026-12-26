---
title: "Strong winds"
data_id: "strong-winds"
names: ["storm modifier", "stormy weather", "strong winds are forecasted"]
---
{% assign s = site.data.rules.data.modifiers %}**Strong winds** is an assignment modifier in *UBOAT* that raises the wind speed by up to {{ s.wind_up }}% during an assignment.

## What it changes

The change is not constant. It rises and falls over time, and at some moments it is zero. It builds up over the first {{ s.build_up_hours }} hours of the assignment and applies wherever the boat is, not only in the target area. It fades in the same way after the assignment ends.
