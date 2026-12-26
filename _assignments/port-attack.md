---
title: "Port attack"
data_id: "port-attack"
order: 5
names: ["mission"]
---
{% assign a = page.data_id | find_row: "assignments" %}Sneak into an enemy port and sink {{ a.sinks }} ships of corvette size or larger.

## Unlocking it

- The skipper needs the {{ "daredevil" | ref: "perks" }} skill.
- The port needs its Aerial reconnaissance project finished. They are on [Headquarters](/headquarters/).
- It is always a hard assignment, so only the last row of the pay table applies.
