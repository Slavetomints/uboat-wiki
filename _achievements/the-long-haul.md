---
title: "The Long Haul"
data_id: "the-long-haul"
group: "Finishing a campaign"
names: ["1939 to 1945"]
---
{% assign n = page.data_id | find_row: "achievements" %}{% assign n = n.needs %}The campaign has to start before {{ n.before | day }}. These do: {% assign first = "" | split: "" %}{% for c in site.data.campaigns.data %}{% if c.date < n.before %}{% assign first = first | push: c.id %}{% endif %}{% endfor %}{{ first | refs: "campaigns" }}.

## Ending the campaign

A campaign counts as finished when you scuttle your boat or surrender at sea.

- Scuttling opens on {{ n.scuttle | day }}. Be within {{ n.km }} km of land or near a port, with no enemies around, and choose Scuttle on your own boat.
- The war ends on {{ n.over | day }}. From then on you can also surrender to an enemy warship or in a port.
- Be at sea on that day. If you are docked, the game surrenders the boat for you, and that ending does not check for achievements.
