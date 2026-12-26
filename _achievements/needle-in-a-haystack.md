---
title: "Needle In a Haystack"
data_id: "needle-in-a-haystack"
group: "Sinking ships"
pic: "ships/liberty"
names: ["named ship"]
---
{% assign n = page.data_id | find_row: "achievements" %}{% assign n = n.needs %}Headquarters sometimes asks you to sink one named ship. This counts when that ship sails in a group of at least {{ n.ships }}.

## Good to know

- Sink the named ship first. Sinking any other ship of that group before it loses this chance.
- The orders come during a patrol. How often depends on the {{ "mission-types" | ref: "settings" }} setting.
- You can sink the rest afterwards.
