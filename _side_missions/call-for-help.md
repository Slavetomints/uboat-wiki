---
title: "Call for help"
data_id: "call-for-help"
names: ["ally needs help", "help request", "distress call", "SOS"]
---
{% assign s = site.data.rules.data.side %}**Call for help** is a side mission in *UBOAT* in which another U-boat asks for supplies. It is only given on patrol, before 75% of the patrol is done, or in free roam.

## What they need

The message says which of three things the boat has run out of. Each is as likely as the others:

| Request | Amount |
|---|---|
| Replacement parts | 1 |
| Medical supplies | 1 med kit |
| Food | {{ s.help_food }} units |
{: .data}

Food is not asked for if {{ "food-management" | ref: "settings" }} is off.

## Walkthrough

1. Read the message. From then on the other boat waits for {{ s.help_days }} days, and its position is marked on the map.
2. Come close to it on the surface and send a team. The goods can be carried by the team or taken from the storage of the player's boat.
3. Choose to give them what they asked for.

## Rewards

The mission gives {{ s.help_reputation }}% of a [reputation](/headquarters/) point, and 8 [Iron Cross](/medals/) points to each member of the team. It pays no money.
