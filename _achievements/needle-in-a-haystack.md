---
title: "Needle In a Haystack"
data_id: "needle-in-a-haystack"
group: "Sinking ships"
pic: "ships/liberty"
names: ["named ship"]
---
{% assign n = page.data_id | find_row: "achievements" %}{% assign n = n.needs %}Headquarters sometimes orders a boat on patrol to sink one ship, which is given by name. The achievement is given when that ship sails in a group of at least {{ n.ships }} ships and is the first of the group to be sunk. If another ship of the group sinks before it, the chance is lost. The rest of the group can be attacked afterwards.

How often such orders arrive depends on the setting {{ "mission-types" | ref: "settings" }}.
