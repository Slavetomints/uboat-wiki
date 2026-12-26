---
title: "Wreckage"
data_id: "wreckage"
names: ["floating crates", "wooden chest", "debris"]
---
{% assign ev = site.data.rules.data.events %}**Wreckage** is a random event in *UBOAT* in which the boat meets what is left of a sunken British freighter. It is the only random event that takes place outside the boat.

## When it happens

The boat has to be moving, with a view of more than 4 km. It only happens in these large squares of the map: {{ ev.wreck_squares | join: ", " }}. The squares can be seen on the [map](/map/).

## What it gives

The wreckage appears {{ ev.wreck_km }} km away, in front of the boat or to one side. Time compression stops. One or two large wooden chests float near it, and both hold goods of the same type. The type is one of these, with the same chance for each:

- Medical goods
- Food
- Valuables
- Resources
- Rubber
- Utilities
- Tea
- Tobacco
- Ammunition

Each chest is filled to between 30% and 80% of what one slot can hold.
