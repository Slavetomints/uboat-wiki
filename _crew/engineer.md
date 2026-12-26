---
title: "Engineer"
data_id: "engineer"
---
{% assign rules = site.data.rules.data %}{% assign fx = site.data.station_rules.data %}
Engineers run the machines and repair what breaks. Officers of other classes can repair as well, but they only reach {{ fx.repair_other | round }}% of the speed of an engineer.

## Work on board

The skills of the class are used at the [diesel engines](/stations/diesel-engines/), the [torpedo tubes](/stations/torpedo-tubes/) and the [workshop](/stations/workshop/), and in repairs anywhere on the boat. At the [command station](/stations/command-station/) the extra sailors of an engineer search the boat for hidden flaws and guard the devices.
