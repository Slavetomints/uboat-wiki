---
title: "Skipper's desk"
data_id: skippers-desk
names: [captain's desk, journal, logbook]
---
{% assign s = page.data_id | find_row: "stations" %}{% assign fx = site.data.station_rules.data %}{% assign rules = site.data.rules.data %}
The **skipper's desk** is a small desk on the Type VII boats where the journal can be read.

## Use

It only works in first person. Using the desk opens the journal.
