---
title: "Ace of the Depths"
data_id: "ace-of-the-depths"
group: "Finishing a campaign"
names: ["90% realism", "hardcore"]
---
{% assign n = page.data_id | find_row: "achievements" %}{% assign n = n.needs %}The realism score of the campaign has to be {{ n.goal }}% or more when the campaign ends. Once a campaign reaches {{ n.goal }}%, the game locks its settings. They can be unlocked again, but this gives up the achievement for the rest of that campaign.

What each setting adds to the score is shown by the [Realism calculator](/calculators/realism/).

## Ending the campaign

A campaign counts as finished when the player scuttles the boat or surrenders at sea. The game checks for the achievement at that moment.

Scuttling is possible from {{ n.scuttle | day }}. The boat has to be within {{ n.km }} km of land or near a port, with no enemies around, and the option Scuttle appears on the boat itself. The war ends on {{ n.over | day }}. From then on the boat can also surrender to an enemy warship or in a port.

A boat that is docked on the day the war ends is surrendered by the game itself. That ending does not check for achievements, so the boat has to be at sea on that day.
