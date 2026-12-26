---
title: "Focus"
data_id: "focus"
sources: {"Lead": ["text", "code"], "All": ["data", "code"]}
---
{% assign rules = site.data.rules.data %}{% assign fx = site.data.station_rules.data %}
The skill works at the [targeting sight](/stations/targeting-sight/) and the periscopes. The description in the game promises 25% faster tracking, but the officer follows a target {{ rules.focus_aim_percent }}% faster. When the player looks through the instrument in first person, {{ rules.focus_steady_percent }}% more of the sway is taken out of the view.

The skill adds up with {{ "bullseye" | ref: "perks" }}, the reward for the campaign objective {{ "sink-warships-on-anchor" | ref: "objectives" }}.
