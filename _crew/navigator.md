---
title: "Navigator"
data_id: "navigator"
sources: {"Lead": ["text", "code"], "All": ["data", "code"]}
---
{% assign rules = site.data.rules.data %}{% assign fx = site.data.station_rules.data %}
The skill works at the [navigator's station](/stations/navigators-station/) and during the inspection of ships.

## Navigation quality

Navigation quality shows how well the crew knows where the boat is. Other officers can bring it up to 100%. This officer can bring it up to {{ rules.navigator_percent }}%, which leaves a reserve that takes longer to run out. What the quality does is described on [Navigation](/how-it-works/navigation/).

## Inspecting ships

In the boarding team of a neutral freighter, the officer can tell the captain that the course of the ship does not fit the port named in its papers. This choice is not offered without the skill.

The visit to a merchant ship is described on [Inspecting ships](/how-it-works/inspecting-ships/).
