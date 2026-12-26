---
title: "Pump"
data_id: pump
names: [trim pump, bilge pump, flooding, water]
---
{% assign s = page.data_id | find_row: "stations" %}{% assign fx = site.data.station_rules.data %}{% assign rules = site.data.rules.data %}
The **pump** removes water from inside the boat and evens out its balance. It stands in the control room, runs on battery power and is one of the louder machines on board.

## Pumping

The pump can empty any room, but not all of them equally fast. It is quickest in the control room. The deeper the boat is, the harder the sea pushes back and the slower the pump gets. At {{ fx.pump_none_m }} m it no longer moves any water. The [Repair and flooding calculator](/calculators/flooding/) gives the time to empty each room at a chosen depth.

Anyone can switch it on and off, and it does not need a crew.

How fast water comes in at each depth is on [Flooding and repairs](/how-it-works/flooding-and-repairs/).
