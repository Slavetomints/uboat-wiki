---
title: "Gyrocompass"
data_id: gyrocompass
names: [compass, gyro]
---
{% assign s = page.data_id | find_row: "stations" %}{% assign fx = site.data.station_rules.data %}{% assign rules = site.data.rules.data %}
The **gyrocompass** is the compass of the boat that finds north without a magnet. It makes navigation faster and safer.

## Effect

While the gyrocompass runs, work at the [navigator's station](/stations/navigators-station/) goes {{ rules.gyro_times }} times as fast, and the chance to get lost is {{ rules.gyro_lost_percent }}% lower. The description in the game says that navigation errors become four times smaller, which is not the number it uses.

When it is off or broken, the other compasses on board no longer show where north is, and exploration mode cannot be started.

## Power and noise

The gyrocompass uses battery power and makes a little noise, so it is sometimes switched off to hide or to save the battery. After it is switched on again it needs time to start up before it works.
