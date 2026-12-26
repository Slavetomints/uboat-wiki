---
title: "U-flak"
data_id: "u-flak"
group: "Sinking ships"
pic: "aircraft/short-sunderland"
names: ["anti-aircraft", "flak", "planes"]
---
{% assign n = page.data_id | find_row: "achievements" %}{% assign n = n.needs %}Shoot down {{ n.goal }} of them. The game keeps count in your Steam stats, so they can be spread over several campaigns. Any aircraft counts.

## Good to know

- Your boat has to be the last to hit it.
- What each one takes is on the [Deck gun and flak calculator](/calculators/deck-gun-and-flak/).
