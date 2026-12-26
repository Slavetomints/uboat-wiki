---
title: "The Long Haul"
data_id: "the-long-haul"
group: "Finishing a campaign"
names: ["1939 to 1945"]
---
{% assign n = page.data_id | find_row: "achievements" %}{% assign n = n.needs %}The campaign has to begin before {{ n.before | day }} and has to be played until it is finished.

## Campaign starts

These campaign starts are early enough: {% assign first = "" | split: "" %}{% for c in site.data.campaigns.data %}{% if c.date < n.before %}{% assign first = first | push: c.id %}{% endif %}{% endfor %}{{ first | refs: "campaigns" }}.

## Ending the campaign

A campaign counts as finished when the player scuttles the boat or surrenders at sea. The game checks for the achievement at that moment.

Scuttling is possible from {{ n.scuttle | day }}. The boat has to be within {{ n.km }} km of land or near a port, with no enemies around, and the option Scuttle appears on the boat itself. The war ends on {{ n.over | day }}. From then on the boat can also surrender to an enemy warship or in a port.

A boat that is docked on the day the war ends is surrendered by the game itself. That ending does not check for achievements, so the boat has to be at sea on that day.
