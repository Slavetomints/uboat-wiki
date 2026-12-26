---
title: "Rendezvous with a Japanese submarine"
data_id: "rendezvous-with-a-japanese-submarine"
names: ["RendezvousMission", "Type B1", "classified cargo", "VIP"]
---
{% assign s = site.data.rules.data.side %}**Rendezvous with a Japanese submarine** is a side mission in *UBOAT* in which the player meets a Japanese boat at sea and takes over a cargo or a passenger. It ends the patrol that the boat was on, which then counts as completed. An [assignment](/assignments/rendezvous/) given in port is about similar meetings.

## When it happens

It is given from 1 April 1942, on patrol or in free roam, to a boat with at least {{ s.meet_fuel }}% of its fuel left. The meeting place is between {{ s.meet_near_km }} and {{ s.meet_far_km | num }} km away, and nearer if there is little fuel.

## Walkthrough

1. The message gives a square and a time. The time is worked out for a boat that sails in a straight line at {{ s.meet_kmh }} km/h.
2. Enter the square before that time. Arriving late cancels the mission. The message warns against being early, but the submarine appears as soon as the boat enters the square.
3. Come close on the surface, stop and send a delegation.
4. Ask about the cargo or the passenger, and wait until it is brought on deck. A crate has to be moved to the main storage of the boat.
5. Return to the home port.

Whether it is a cargo or a passenger is decided at random, with the same chance for both.
