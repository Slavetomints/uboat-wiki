---
title: "Echosounder"
data_id: echosounder
names: [fathometer, depth sounder, echo sounder, seabed]
---
{% assign s = page.data_id | find_row: "stations" %}{% assign fx = site.data.station_rules.data %}{% assign rules = site.data.rules.data %}
The **echosounder** is a device in the control room that measures how much water there is between the boat and the sea bed.

## The two pings

It sends out a sound and listens for the echo. The crew can choose between two strengths.

| Ping | Reaches | Enemies can hear it |
|---|---|---|
| Shallow | {{ fx.ping_shallow }} m | No |
| Deep | {{ fx.ping_deep | num }} m | Yes, when they are near |

## Reading

The number it gives is the water below the boat, not the full depth of the sea. To get the depth of the sea, the depth of the boat has to be added to it. The echo gets weaker the deeper the sea bed is, and it is weaker over some parts of the sea bed than over others.

Any crew member can use the echosounder. It does not need an officer.
