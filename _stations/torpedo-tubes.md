---
title: "Torpedo tubes"
data_id: torpedo-tubes
names: [torpedo launchers, loading torpedoes, reload]
---
{% assign s = page.data_id | find_row: "stations" %}{% assign fx = site.data.station_rules.data %}{% assign rules = site.data.rules.data %}
The **torpedo tubes** launch the torpedoes of the boat. The room behind them also holds the spare torpedoes, and officers load and maintain them there.

## Tubes

{% assign tubes = site.data.boats.data %}| U-boat | In the bow | In the stern |
|---|---|---|
{% for b in tubes %}{% if b.screen %}{% assign st = s.places | where: "boat", b.id | where: "room", "Stern Torpedo Room" %}| {{ b.id | ref: "boats" }} | {{ b.tubes | split: " " | first }} | {{ st.size }} |
{% endif %}{% endfor %}

## Loading

Loading a torpedo takes an officer, and is much faster with sailors to help. An engineer with the skill {{ "torpedo-mechanic" | ref: "crew" }} loads {{ rules.torpedo_mechanic_speed | minus: 1 | times: 100 | round }}% faster. Loading is loud, and while it goes on some devices in the room cannot be reached.

On the Type VII boats, spare torpedoes can also be kept outside in the [upper deck torpedo storage](/stations/upper-deck-torpedo-storage/). They have to be brought in on the surface before they can be loaded.

## Maintenance

A torpedo that was not maintained for a while is more likely to be a dud. A torpedo in a tube can be maintained without taking it out, and an officer can also be told to do it as part of loading. How maintenance changes the chance of a dud is on [Torpedo duds](/how-it-works/torpedo-duds/).
