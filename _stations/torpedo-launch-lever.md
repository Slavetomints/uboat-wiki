---
title: "Torpedo launch lever"
data_id: torpedo-launch-lever
names: [fire lever, launch torpedo]
---
{% assign s = page.data_id | find_row: "stations" %}{% assign fx = site.data.station_rules.data %}{% assign rules = site.data.rules.data %}
The **torpedo launch lever** in the conning tower fires the torpedoes in the tubes that were picked on the [torpedo fire control boxes](/stations/torpedo-fire-control-boxes/).

## Launching

The boxes also have a switch for the active launch lever, with the settings Off, Bridge and UZO. UZO is the [targeting sight](/stations/targeting-sight/). Each tube has a lever of its own in the torpedo room as well, which fires only that tube.

## Warnings

The lever warns the player when something is not set right. It does so in these cases:

- No tubes are selected.
- Some of the selected tubes are not flooded.
- The selected gyro angle receiver does not belong to the selected tubes.
- The gyro angle receiver is set by hand and does not follow the calculator.
- The torpedo speed on the calculator is not the speed set on the torpedoes.
