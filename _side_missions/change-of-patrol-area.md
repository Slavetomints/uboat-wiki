---
title: "Change of patrol area"
data_id: "change-of-patrol-area"
names: ["change patrol target", "new squares"]
---
{% assign s = site.data.rules.data.side %}A **change of patrol area** is a side mission in *UBOAT* in which headquarters moves a patrol to other squares of the map. It comes at most once per patrol, before {{ s.change_percent }}% of the patrol is done, and only if the boat has torpedoes left.

## What changes

The new squares are within {{ s.change_km }} km of the boat, and close enough to be reached with the fuel on board. The distance already covered still counts, and the pay stays the same. The change takes effect when the message is read.

If the patrol belongs to a campaign objective, the new squares belong to it too.
