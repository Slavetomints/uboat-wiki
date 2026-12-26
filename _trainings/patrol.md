---
title: "Training: Patrol"
data_id: "patrol"
names: ["tutorial 4", "Tutorial 04", "first patrol"]
---
{% assign rules = site.data.rules.data %}{% assign t = page.data_id | find_row: "trainings" %}**Training: Patrol** is the fourth tutorial mission of *UBOAT* and the longest. It is a first patrol with a series of prepared emergencies: a call for help, an aircraft, a leak, a wounded officer, a destroyer and a panicking sailor.

## Walkthrough

### The patrol

The map shows the area to patrol. Inside it the player plots a route of at least {{ rules.training.patrol_km | num }} km, adding points by holding SHIFT. A route that leaves the area has to be drawn again.

### The call for help

After {{ rules.training.radio_km | num }} km the radioman is sent to the {{ "radio-room" | ref: "stations" }}, takes down a message and decodes it. It is an SOS from another U-boat, a Type VIIC that was attacked from the air. The radio direction finder shows where it came from as an arc on the map, and the boat sets a course along it.

### The aircraft

Near the damaged boat a {{ "bristol-beaufort" | ref: "aircraft" }} attacks. The instructor says that diving is normally the better choice, but this time an officer is sent to the anti-aircraft gun. The boat cannot dive during this part. The other U-boat is always sunk before the aircraft turns on the player. The aircraft always damages the boat, and is then shot down no matter how well the gunners aim.

### The leak

The game asks for a pause at this point, to plan the repairs:

1. The engineer repairs the breach in the hull.
2. The {{ "pump" | ref: "stations" }} is turned on.
3. The radioman treats the wounded officer.

### The destroyer

After the repairs an {{ "f-class" | ref: "ships" }} destroyer appears. The boat dives to at least {{ rules.training.dive_m }} m, or less where the sea is not that deep, and is ordered to run silent. The mission raises the stress of the crew by itself until one of the sailors panics, and an officer has to be sent to calm them down.

When the destroyer has left, the boat surfaces and finishes the rest of the patrol distance. The mission ends in port.

## While it runs

{{ "contacts-mode" | ref: "settings" }} is set to normal. Bombs, depth charges and shells do no damage to the boat or its crew, apart from the damage that the mission itself sets up. No other ships or aircraft are created near the boat, and storms stay far away. If the campaign has not reached the war yet, the clock is moved forward to 4 September 1939. The effects of long dives, deep water and stress in normal play are described in [Diving deep](/how-it-works/diving-deep/) and [Stress and discipline](/how-it-works/stress-and-discipline/).
