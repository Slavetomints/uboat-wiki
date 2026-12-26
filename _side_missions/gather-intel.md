---
title: "Gather intel"
data_id: "gather-intel"
names: ["port defenses", "find AA guns", "reconnaissance"]
---
{% assign s = site.data.rules.data.side %}**Gather intel** is a side mission in *UBOAT* in which the player counts the anti-aircraft guns of an enemy or neutral port through the periscope. It ends the assignment that the boat was on, which then counts as completed.

## When it happens

It can come in the second half of a patrol, in free roam, or after a spy has been put ashore. On patrol and in free roam the port is within {{ s.intel_km }} km. The boat needs torpedoes on board, even though the mission does not use them.

## Walkthrough

1. Sail to the port named in the message.
2. Go to periscope depth and look for anti-aircraft guns on land. Each gun counts once it has been identified.
3. The mission asks for two to four guns, always fewer than the port has. A counter shows how many are left.
4. Send the report and return to port.

## Rewards

The report pays <span class="cash">{{ s.intel_pay | num }}</span> if it is sent at once and less the longer it waits. The assignment is paid as normal.
