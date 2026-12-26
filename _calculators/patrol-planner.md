---
title: Patrol planner
order: 6
calc: patrol
uses: [boats, fuel, travel, food]
gives: Fuel, food and days for a whole patrol, and what is left when you are home
names: [patrol calculator, trip planner, return margin]
description: "UBOAT patrol planner: fuel and food for the way out, the patrol and the way home, with the margin left at the end."
sources: { How it is worked out: [data, code, sums] }
---
{% assign c = site.data.calc.data %}
## How it is worked out

- Way out and back = distance ÷ speed in that gear, twice
- Fuel = hours × litres an hour in the gear × {{ c.fuel.tonnes_per_litre | times: 1000 | round: 3 }} kg
- Food = days × people × {{ c.food.a_day }}, times the square root of the number of kinds. Without anyone in the galley it is times {{ c.food.no_cook }} instead.

Measure the way out on the [map](/map/). The speeds are the ones the game expects in calm water. Charging the battery and chasing ships burn extra. The results have not been checked in the running game yet.

Fuel alone is on [Fuel and range](/calculators/fuel-and-range/), and food alone on [Food supplies](/calculators/food-supplies/).
