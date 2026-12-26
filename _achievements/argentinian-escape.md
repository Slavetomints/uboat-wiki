---
title: "Argentinian Escape"
data_id: "argentinian-escape"
group: "Finishing a campaign"
names: ["Argentina", "U-977", "South America"]
---
{% assign n = page.data_id | find_row: "achievements" %}{% assign n = n.needs %}End the campaign with your boat between {{ n.north }}° and {{ n.south }}° south, and between {{ n.east }}° and {{ n.west }}° west. That covers the coast of Argentina and Uruguay.

## Ending the campaign

A campaign counts as finished when you scuttle your boat or surrender at sea.

- Scuttling opens on {{ n.scuttle | day }}. For this one, be off South America, within {{ n.km }} km of land or near a port, with no enemies around, and choose Scuttle on your own boat.
- The war ends on {{ n.over | day }}. From then on you can also surrender to an enemy warship or in a port.
- Be at sea on that day. If you are docked, the game surrenders the boat for you, and that ending does not check for achievements.

## Fuel

The [Fuel and range calculator](/calculators/fuel-and-range/) works out whether your boat gets there.
