---
title: "U-flak"
data_id: "u-flak"
group: "Sinking ships"
pic: "aircraft/short-sunderland"
names: ["anti-aircraft", "flak", "planes"]
---
{% assign n = page.data_id | find_row: "achievements" %}{% assign n = n.needs %}The player has to shoot down {{ n.goal }} aircraft of any kind. The boat has to be the last to hit each of them. The game keeps the count in the Steam statistics, so they can be shot down in different campaigns.

How many hits each aircraft takes is worked out by the [Deck gun and flak calculator](/calculators/deck-gun-and-flak/).
