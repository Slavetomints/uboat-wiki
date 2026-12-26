---
title: "Argentinian Escape"
data_id: "argentinian-escape"
group: "Finishing a campaign"
names: ["Argentina", "U-977", "South America"]
---
{% assign n = page.data_id | find_row: "achievements" %}{% assign n = n.needs %}The campaign has to end with the boat between {{ n.north }}° and {{ n.south }}° south and between {{ n.east }}° and {{ n.west }}° west. This area covers the coast of Argentina and Uruguay.

## Ending the campaign

A campaign counts as finished when the player scuttles the boat or surrenders at sea. The game checks for the achievement at that moment.

Scuttling is possible from {{ n.scuttle | day }}. The boat has to be within {{ n.km }} km of land or near a port, with no enemies around, and the option Scuttle appears on the boat itself. The war ends on {{ n.over | day }}. From then on the boat can also surrender to an enemy warship or in a port.

A boat that is docked on the day the war ends is surrendered by the game itself. That ending does not check for achievements, so the boat has to be at sea on that day.

## Fuel

The voyage is one of the longest in the game. Whether a boat can make it on its own fuel is worked out by the [Fuel and range calculator](/calculators/fuel-and-range/).
