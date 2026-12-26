---
title: "Radioman"
data_id: "radioman"
---
{% assign rules = site.data.rules.data %}{% assign fx = site.data.station_rules.data %}
Radiomen work the devices for listening and for sending messages, and they are the medics of the boat.

## Work on board

In the [radio room](/stations/radio-room/) a radioman works at full speed, while officers of other classes only reach {{ fx.radio_other | round }}%. In the [listening room](/stations/listening-room/) other officers reach {{ fx.hydro_other | round }}%. A radioman can treat hurt crew members if there is a {{ "medkit" | ref: "supplies" }} in storage. Everyone else has to carry the medkit with them. With the skill {{ "medical-training" | ref: "crew" }} the medkit is no longer needed.
