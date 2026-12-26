---
title: "Convoy? What Convoy?"
data_id: "convoy-what-convoy"
group: "Sinking ships"
pic: "ships/large-freighter-01"
names: ["whole convoy"]
---
{% assign n = page.data_id | find_row: "achievements" %}{% assign n = n.needs %}A whole convoy has to be sunk. It needs at least {{ n.ships }} ships at the moment the boat reaches it, and the boat has to be the last to hit every one of them.

## What counts

Escorts count as ships of the convoy. Ships that leave the convoy during the fight still have to be sunk. The count is lost when the boat docks, so the whole convoy has to go down in one patrol.

The number of ships in a convoy depends on the setting {{ "size-of-convoys" | ref: "settings" }}.
