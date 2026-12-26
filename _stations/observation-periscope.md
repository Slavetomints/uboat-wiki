---
title: "Observation periscope"
data_id: observation-periscope
names: [sky periscope, periscope]
---
{% assign s = page.data_id | find_row: "stations" %}{% assign fx = site.data.station_rules.data %}{% assign rules = site.data.rules.data %}
The **observation periscope** is the periscope in the control room. It is made for watching the sky and for a quick look around the boat.

## Use

It sees single ships as far as the [attack periscope](/stations/attack-periscope/) does, but groups of ships from less far away. Its head is also easier for the enemy to see. It is shorter, {{ s.device.length_m }} m on the Type VII boats and {{ s.device2.length_m }} m on the Type II, so the boat has to come closer to the surface to use it.

Any officer can look through it. One sailor can also have the job of keeping watch at it. That sailor starts by themselves when the boat is shallow enough and nobody is watching from the bridge or the attack periscope. When an officer at the attack periscope has two sailors to help, the second one stands here.

## Being seen

A periscope that stands above the water can be seen by lookouts on ships and aircraft, and some radars can pick it up. The rules are on [Being found](/how-it-works/being-found/), and the [Being found calculator](/calculators/being-found/) gives the distance for a certain situation.
