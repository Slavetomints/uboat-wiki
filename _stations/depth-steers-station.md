---
title: "Depth steers station"
data_id: depth-steers-station
names: [hydroplanes, dive planes, depth rudders]
---
{% assign s = page.data_id | find_row: "stations" %}{% assign fx = site.data.station_rules.data %}{% assign rules = site.data.rules.data %}
The **depth steers station** is the place in the control room where the crew works the diving planes, the horizontal rudders at the bow and stern that hold the boat at its depth.

## Electric and manual steering

The planes are moved by an electric motor or by hand. The motor is accurate but makes noise that enemies can hear and uses power. By hand it is silent and uses no power, but the boat holds its depth less well. In rough weather that can be enough to lose periscope depth. Any crew member can switch between the two.

| Steering | Depth keeping | Noise | Power |
|---|---|---|---|
| Electric | Accurate | {{ s.device.noise }} | Used |
| Manual | Less accurate | None | None |

## Officer

An engineer can be put in charge of the planes. They then push {{ fx.planes_force }} times as hard, which makes the boat dive faster, and depth keeping stays on without a break. This keeps the boat from breaking the surface by accident in high waves.

## Sailors

With the setting {{ "expanded-sailor-management" | ref: "settings" }} turned on, two sailors have to be at the planes. With one or none, the boat answers its depth orders worse. With the setting turned off, the planes work without anyone there.
