---
title: "War and Peace"
data_id: "war-and-peace"
group: "Finishing a campaign"
names: ["end of the war", "finish campaign"]
---
{% assign n = page.data_id | find_row: "achievements" %}{% assign n = n.needs %}Every campaign start and every realism score is allowed.

## Ending the campaign

A campaign counts as finished when the player scuttles the boat or surrenders at sea. The game checks for the achievement at that moment.

Scuttling is possible from {{ n.scuttle | day }}. The boat has to be within {{ n.km }} km of land or near a port, with no enemies around, and the option Scuttle appears on the boat itself. The war ends on {{ n.over | day }}. From then on the boat can also surrender to an enemy warship or in a port.

A boat that is docked on the day the war ends is surrendered by the game itself. That ending does not check for achievements, so the boat has to be at sea on that day.
