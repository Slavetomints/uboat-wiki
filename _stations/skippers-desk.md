---
title: "Skipper's desk"
data_id: skippers-desk
names: [captain's desk, journal, logbook]
---
{% assign s = page.data_id | find_row: "stations" %}{% assign fx = site.data.station_rules.data %}{% assign rules = site.data.rules.data %}
The **skipper's desk** is a small desk on the Type VII boats where the journal can be read.

## Use

The desk only works in first person, and using it opens the journal. The journal can also be opened from the ordinary view.

## Journal

The journal collects the radio messages and reports that the boat has received, in groups by subject and month. Opening a group marks its messages as read. At the bottom of each group is a field where the player can write an entry of their own, which is saved with the others.
