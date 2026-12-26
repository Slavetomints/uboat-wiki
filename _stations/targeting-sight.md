---
title: "Targeting sight"
data_id: targeting-sight
names: [UZO, torpedo sight, surface aiming]
---
{% assign s = page.data_id | find_row: "stations" %}{% assign fx = site.data.station_rules.data %}{% assign rules = site.data.rules.data %}
The **targeting sight**, also called the UZO, is the large pair of binoculars on a stand on the bridge. It is used to aim torpedoes while the boat is on the surface. The Type IIA is the only boat without one.

## Use

The sight sends the direction it points in to the [torpedo calculator](/stations/torpedo-calculator/). It sees as far as the binoculars on the [bridge](/stations/bridge/) but stands much steadier.

An officer who works here watches for targets and can be ordered to work out a torpedo shot at one of them. The player can also use it in first person.

## Extra sailors

| Extra sailors | Sight | Aiming speed |
|---|---|---|
| 1 | +{{ fx.bridge_sight[0] | round }}% | +{{ fx.bridge_aim[0] | round }}% |
| 2 | +{{ fx.bridge_sight[1] | round }}% | +{{ fx.bridge_aim[1] | round }}% |

The descriptions in the game, quoted under Orders, promise more aiming speed than the sailors give.

An officer with the skill {{ "focus" | ref: "crew" }} aims {{ rules.focus_aim_percent }}% faster and holds the sight {{ rules.focus_steady_percent }}% steadier.
