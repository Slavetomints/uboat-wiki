---
title: "Free roam"
data_id: "free-roam-mode"
names: ["sandbox", "no assignment", "leave port without a mission"]
---
**Free roam** in *UBOAT* is a trip without an [assignment](/assignments/). The game itself calls it a patrol.

{% assign f = site.data.rules.data.free_roam %}## Unlocking it

Free roam is a right that is bought from headquarters for {{ f.cost }} reputation point, under the name {{ "free-roam" | ref: "reputation" }}. From then on the boat can leave port without an assignment.

## What is different

- There is no target area and no goal. The trip can go anywhere.
- Nothing is paid for the trip itself. Ships that are sunk and reports that are sent pay as they do on a patrol.
- The skipper gets no Iron Cross points for completing it.
- Most [side missions](/side-missions/) are far rarer. Each time the game checks whether one of them is possible, the answer is yes in only {{ f.side_percent }}% of cases.
- The same side mission can come more than once.
