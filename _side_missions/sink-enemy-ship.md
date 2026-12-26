---
title: "Sink enemy ship"
data_id: "sink-enemy-ship"
names: ["sink ship", "lend-lease", "hunt", "VIP ship"]
---
{% assign s = site.data.rules.data.side %}**Sink enemy ship** is a side mission in *UBOAT* in which headquarters names one ship in a convoy or a group of warships that has to be sunk. It is only given on patrol or in free roam, to a boat that has torpedoes left.

## Walkthrough

1. The message names the ship or its class, and gives the square, course and speed of its group. The group has at least three ships and is within 1,000 km.
2. Headquarters sends a new message when the group changes course. With {{ "mission-markers" | ref: "settings" }} set to always, the group is marked on the map as well.
3. Find the group and sink the named ship. Warships are named by class, and the target is the only ship of its class in the group.

## Reasons given

The story depends on which ships are near:

| Reason | Target |
|---|---|
| American technology for Britain, from April 1941 | An American freighter on its way to a British port |
| An American warship for Britain, from April 1941 | A {{ "sims-class" | ref: "ships" }} or {{ "flower-class" | ref: "ships" }} in a convoy to a British port |
| A British warship for the Americans, from April 1941 | A {{ "flower-class" | ref: "ships" }} in a convoy to an American or Canadian port |
| A British military and political figure | A British warship in a convoy or a group of warships |
| Valuable cargo | A freighter that carries valuables |
| A radar prototype | Any freighter in a convoy |
| A sonar prototype | Any freighter in a convoy |
| A radio direction finder prototype | Any freighter in a convoy |
{: .data}

## Rewards

The ship pays {{ s.hunt_times }} times its normal reward. The rewards are listed in [Ships](/ships/).
