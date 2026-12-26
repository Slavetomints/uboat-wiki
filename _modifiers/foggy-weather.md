---
title: "Foggy weather"
data_id: "foggy-weather"
names: ["fog modifier", "foggy weather is expected"]
---
{% assign s = site.data.rules.data.modifiers %}**Foggy weather** is an assignment modifier in *UBOAT* that makes the weather foggier during an assignment.

## What it changes

The change is not constant. It rises and falls over time, and at some moments it is zero. It builds up over the first {{ s.build_up_hours }} hours of the assignment and applies wherever the boat is, not only in the target area. It fades in the same way after the assignment ends.
