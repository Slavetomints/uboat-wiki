---
title: "Training: Torpedo Attack"
data_id: "torpedo-attack"
names: ["tutorial 3", "Tutorial 03", "crew management"]
---
{% assign rules = site.data.rules.data %}{% assign t = page.data_id | find_row: "trainings" %}**Training: Torpedo Attack** is the third tutorial mission of *UBOAT*. It teaches how to give orders to officers, how to find a ship with the hydrophone and how to sink one with torpedoes, and ends with the inspection of a neutral ship.

## Walkthrough

### Finding the freighter

Another U-boat has reported freighters, and the map shows where they are expected. When the boat arrives, the officers leave their stations so that the player can place them by hand.

The hydrophone does not work on the surface, so the boat goes to periscope depth. The radioman is sent to the {{ "listening-room" | ref: "stations" }} and hears a freighter after a while. The contact appears on the map as a blue arc. Holding CTRL and clicking the arc with the right mouse button plots a course to meet it.

### The attack

When the freighter comes into sight, an officer is sent to the {{ "attack-periscope" | ref: "stations" }} and ordered to work out a shot by clicking the ship with the right mouse button. The target is a British {{ "n-a1" | ref: "ships" }}. The player then floods at least three torpedo tubes, waits for the light that shows that the angle in the torpedoes is set, and fires.

If the freighter stays afloat and the boat has a deck gun, the boat surfaces and an officer finishes the ship with the gun. A Type VII without a deck gun is lent one ({{ "artillery-8-8-cm" | ref: "guns" }}) for the mission, which is taken off again at the end.

### The second ship

Now a second freighter has to be found from the bridge. The officer on watch gets sailors to help, which makes the watch see further. The ship is another N-A1, under the flag of Sweden. It cannot be sunk until the boarding team is on it.

The boat has to come close enough to send a boarding team. The team needs an officer and explosives. On board it asks for the papers of the ship, tells the crew to leave, goes to the engine room and plants the charge. The mission is complete when the boat returns to port.

## While it runs

The mission changes several settings until it ends:

| Setting | Value during the mission |
|---|---|
| {{ "torpedo-flaws" | ref: "settings" }} | Basic |
| {{ "hardcore-aiming-mode" | ref: "settings" }} | Off |
| {{ "contacts-mode" | ref: "settings" }} | Normal |
| {{ "detection-feedback" | ref: "settings" }} | None |
{: .data}

If the campaign has not reached the war yet, the clock is moved forward to 4 September 1939. No other ships or aircraft are created near the boat, and storms stay far away. Ammunition does not run out.
