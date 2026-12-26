---
title: "Lost U-boat"
data_id: "lost-u-boat"
names: ["lost ship", "missing submarine", "LostShipMission"]
---
{% assign s = site.data.rules.data.side %}**Lost U-boat** is a side mission in *UBOAT* in which the player searches for a German submarine that has stopped answering. It is only given on patrol, before 75% of the patrol is done, or in free roam.

## Walkthrough

1. Headquarters sends the last known square of the missing boat. The time limit is {{ s.lost_days }} days and starts when the message is read.
2. The boat drifts on the surface somewhere in or near that square. It can be seen from further away than a normal submarine.
3. Send a boarding team and choose **Investigate**. The search takes a while. The player's boat has to stay close.
4. Sink the lost boat. This can be done with torpedoes or the deck gun, or by the team itself: with {{ "explosives" | ref: "supplies" }} on board it can mine the boat, and there is also a choice to scuttle it.
5. Send the report by radio.

<details class="spoilers"><summary>Spoilers</summary><div><p>The boat hit a mine and took on water. The batteries were flooded and gave off chlorine gas, which killed the whole crew.</p></div></details>

After the search there is a {{ s.lost_enemy_percent }}% chance that enemy warships or aircraft are led to the player's position. This does not happen in thick fog.

## Rewards

The report pays <span class="cash">{{ s.lost_pay | num }}</span> if it is sent at once and less the longer it waits, and gives 25% of a [reputation](/headquarters/) point. Everyone in the team gets 25 XP for the search. The skipper gets 7 [Iron Cross](/medals/) points when the lost boat goes down. Sinking it pays nothing by itself.

If the boat is sunk before it has been searched, the mission is cancelled.
