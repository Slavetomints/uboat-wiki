---
title: "Ship Engineer"
data_id: "pyrotechnic"
names: ["Pyrotechnic", "scuttle"]
sources: {"Lead": ["text", "code"], "All": ["data", "code"]}
---
{% assign rules = site.data.rules.data %}{% assign fx = site.data.station_rules.data %}
The skill has two effects, on torpedoes and on ships that are boarded.

## Torpedo damage

Torpedoes do {{ rules.pyrotechnic_percent }}% more damage while the officer is at the [command station](/stations/command-station/). The officer has to be there when the tube is flooded and again when the torpedo is fired. What that means for each ship is in the [Torpedo damage calculator](/calculators/torpedo-damage/).

## Scuttling ships

In a boarding team, the officer can sink an evacuated freighter from its engine room without using {{ "explosives" | ref: "supplies" }}. The same is offered on an abandoned U-boat. The boarding team gets 25 XP for it.

The visit to a merchant ship is described on [Inspecting ships](/how-it-works/inspecting-ships/).
