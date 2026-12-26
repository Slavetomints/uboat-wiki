---
title: "Attack periscope"
data_id: attack-periscope
names: [periscope, scope]
---
{% assign s = page.data_id | find_row: "stations" %}{% assign fx = site.data.station_rules.data %}{% assign rules = site.data.rules.data %}
The **attack periscope** is the periscope in the conning tower. It is the main tool for finding ships and aiming torpedoes while the boat is under water.

## Use

The periscope can be used when the boat is close enough to the surface for its head to stand clear of the waves. It is {{ s.device.length_m }} m long on the Type VII boats and {{ s.device2.length_m }} m on the Type II. Compared with the [observation periscope](/stations/observation-periscope/) it sees groups of ships from further away and its narrow head is harder to spot, but it is not made for searching the sky.

An officer who works here watches for targets and can be ordered to aim torpedoes at one of them. The player can also look through it in first person and take the measurements for the [torpedo calculator](/stations/torpedo-calculator/) by hand.

## Extra sailors

Up to two sailors can help the officer. The first works the torpedo calculator, so the officer can keep looking at the target. The second goes to the observation periscope and searches from there.

| Extra sailors | Sight | Aiming speed |
|---|---|---|
| 1 | +{{ fx.peri_sight[0] | round }}% | +{{ fx.peri_aim[0] | round }}% |
| 2 | +{{ fx.peri_sight[1] | round }}% | +{{ fx.peri_aim[1] | round }}% |

These are the numbers the game uses. Its own descriptions, quoted under Orders, give different ones.

An officer with the skill {{ "focus" | ref: "crew" }} aims {{ rules.focus_aim_percent }}% faster and holds the periscope {{ rules.focus_steady_percent }}% steadier.

## Being seen

A periscope that stands above the water can be seen by lookouts on ships and aircraft, and some radars can pick it up. How far away it is noticed depends on how much of it shows, on the speed of the boat and on the weather. The rules are on [Being found](/how-it-works/being-found/), and the [Being found calculator](/calculators/being-found/) gives the distance for a certain situation.
