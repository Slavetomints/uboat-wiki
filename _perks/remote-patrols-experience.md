---
title: "Remote Patrols Experience"
data_id: "remote-patrols-experience"
---
{% assign p = page.data_id | find_row: "perks" %}{% assign d = p.does %}## In numbers

It works while the officer is at the station.

- Radio: range {{ d.radio }}% longer.
- Hydrophone: groups heard {{ d.range }}% further away, propellers {{ d.loud }}% louder and background noise {{ d.background | abs }}% quieter.
