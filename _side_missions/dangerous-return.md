---
title: "Dangerous return"
data_id: "dangerous-return"
names: ["dangerous return mission", "hunted", "hunters"]
---
{% assign s = site.data.rules.data.side %}**Dangerous return** is a side mission in *UBOAT* in which the enemy has learned about the boat and hunts it on the way home. It can only happen after a spy has been put ashore or during a [rendezvous assignment](/assignments/rendezvous/) that has got under way.

## What happens

Warships and aircraft are sent after the boat, and they know roughly where it is. How many warship groups come at once, and how soon more follow, depends on the difficulty of the assignment:

| Difficulty | Warship groups at once | Wait for the next warships | Wait after the first aircraft |
|---|---|---|---|
{% for w in s.back_waves %}| {{ w.level }} | {{ w.at_once }} | {{ w.ships[0] }} to {{ w.ships[1] }} hours | {{ w.planes[0] }} to {{ w.planes[1] }} hours |
{% endfor %}{: .data}

The first aircraft also set out at once. The waits get longer each time: the second is twice as long as the first, the third three times as long, and so on.

The area in which the enemy looks grows with time and is drawn along the course that the boat was last on. Being seen again gives them the exact position.

No new groups are sent when the boat is within {{ s.back_home_km }} km of its home port, or more than {{ s.back_start_km | num }} km from where the mission began.

## Finishing it

The mission is complete when the boat reaches its home port. It pays nothing extra, but the assignment itself counts as completed and is paid as normal.
