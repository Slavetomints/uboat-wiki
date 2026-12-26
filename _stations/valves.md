---
title: "Valves"
data_id: valves
names: [ballast tanks, vents, blowing, valve watch, diving, surfacing]
---
{% assign s = page.data_id | find_row: "stations" %}{% assign fx = site.data.station_rules.data %}{% assign rules = site.data.rules.data %}
The **valves** let water into the ballast tanks to dive, and blow it out with compressed air to come up.

## Orders

| Order | What it does |
|---|---|
| Flood all ballast tanks | The boat dives |
| Flood bow and stern tank | The boat sinks until its deck is awash |
| Blow bow and stern tank | The boat comes up until its deck is awash |
| Blow all ballast tanks | The boat comes to the surface |
| Blow all ballast tanks (emergency) | The boat comes to the surface as fast as it can |
| Adjust ballast | The boat neither rises nor sinks by itself |

## Compressed air

Blowing the tanks uses compressed air. When the flasks are nearly empty the tanks cannot be blown completely. The [electric compressor](/stations/electric-compressor/) and the [diesel compressor](/stations/diesel-compressor/) fill the flasks.

## Valve watch

One sailor can stand watch at the valves. That sailor carries out ballast orders at once, where otherwise someone has to walk there first. The watch ends when an officer starts to work at the valves.
