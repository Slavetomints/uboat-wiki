---
title: "Convoy? What Convoy?"
data_id: "convoy-what-convoy"
group: "Sinking ships"
pic: "ships/large-freighter-01"
names: ["whole convoy"]
---
{% assign n = page.data_id | find_row: "achievements" %}{% assign n = n.needs %}The convoy needs at least {{ n.ships }} ships at the moment you reach it, and your boat has to be the last to hit every one of them.

## Good to know

- Ships that leave the convoy still have to be sunk.
- Escorts count as ships of the convoy.
- Docking wipes the count, so do it in one patrol.
- A convoy that is just big enough is the easiest. The {{ "size-of-convoys" | ref: "settings" }} setting makes them bigger.
