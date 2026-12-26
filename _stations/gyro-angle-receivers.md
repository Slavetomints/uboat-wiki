---
title: "Gyro angle receivers"
data_id: gyro-angle-receivers
names: [T-Schu-Rec, gyro angle, salvo spread]
---
{% assign s = page.data_id | find_row: "stations" %}{% assign fx = site.data.station_rules.data %}{% assign rules = site.data.rules.data %}
The **gyro angle receivers** are the panels in the torpedo rooms that set the course of the torpedoes before they are fired. There is one in every room with torpedo tubes.

## Use

A torpedo does not have to run straight ahead. Its gyro turns it to a set angle after it leaves the tube. The receiver gets that angle from the [torpedo calculator](/stations/torpedo-calculator/), together with the spread for a salvo, and sets it on the loaded torpedoes. Which of the two receivers gets the angle is chosen on the [torpedo fire control boxes](/stations/torpedo-fire-control-boxes/).

A receiver can also be set by hand in first person. The torpedoes then keep the angle that was set and no longer follow the calculator, until the receiver is put back to automatic.
