---
title: "Ace of the Depths"
data_id: "ace-of-the-depths"
group: "Finishing a campaign"
names: ["90% realism", "hardcore"]
---
{% assign n = page.data_id | find_row: "achievements" %}{% assign n = n.needs %}Realism has to be {{ n.goal }}% or more at the end, and you must never have given up the achievement along the way. While you are at {{ n.goal }}% the game locks the settings. Unlocking them gives it up for good in that campaign.

The [Realism calculator](/calculators/realism/) shows what adds up to {{ n.goal }}%.

## Ending the campaign

A campaign counts as finished when you scuttle your boat or surrender at sea.

- Scuttling opens on {{ n.scuttle | day }}. Be within {{ n.km }} km of land or near a port, with no enemies around, and choose Scuttle on your own boat.
- The war ends on {{ n.over | day }}. From then on you can also surrender to an enemy warship or in a port.
- Be at sea on that day. If you are docked, the game surrenders the boat for you, and that ending does not check for achievements.
