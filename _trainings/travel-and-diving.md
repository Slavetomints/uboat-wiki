---
title: "Training: Travel and Diving"
data_id: "travel-and-diving"
names: ["tutorial 2", "Tutorial 02"]
---
{% assign rules = site.data.rules.data %}{% assign t = page.data_id | find_row: "trainings" %}**Training: Travel and Diving** is the second tutorial mission of *UBOAT*. It covers plotting a course, speeding up time, diving, and looking after the air, the bilges and the compressed air of the boat.

## Walkthrough

### Leaving port

The boat leaves port when the engines are set to the third gear forward. The map shows a marked spot with deeper water, and a click on it with the right mouse button sets the course. The trip takes hours of game time, so the mission shows the time compression buttons. The stronger ones only work outside the port area.

### Periscope depth

At the marked spot the boat dives to periscope depth with a button on the depth meter. The mission then compares the two periscopes. The {{ "observation-periscope" | ref: "stations" }} in the control room is for looking around and is used by the crew. The {{ "attack-periscope" | ref: "stations" }} is for torpedo attacks and needs an officer.

### Deep water

The next order is the greatest safe depth. A deep boat is harder to find and harder to hit, but the air gets worse for as long as it stays under water. The mission has the player turn on the {{ "ventilation" | ref: "stations" }}, which improves the air for a while and makes noise that enemies can hear.

Water also collects in the {{ "bilges" | ref: "stations" }}. The {{ "pump" | ref: "stations" }} removes it, but it gets weaker with depth, so the boat has to go back up before the pump is of use.

### Surfacing

Blowing the tanks uses compressed air. After surfacing, the player turns on a compressor to fill the flasks again. The Type II boats only have the {{ "electric-compressor" | ref: "stations", "electric one" }}, and the Type VII boats have a {{ "diesel-compressor" | ref: "stations" }} as well. The instructor says that at least 25% of the compressed air is needed to surface, and more from a greater depth or with water in the boat.

The mission ends when the boat is back in port.

## While it runs

No other ships or aircraft are created near the boat, and storms stay far away.
