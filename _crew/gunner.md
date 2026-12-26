---
title: "Gunner"
data_id: "gunner"
sources: {"Lead": ["text", "code"], "All": ["data", "code"]}
---
{% assign rules = site.data.rules.data %}{% assign fx = site.data.station_rules.data %}
{% assign p = rules.gunner | times: 100 | round %}The skill works on the deck gun and on the anti-aircraft guns. When the officer fires by order, the shots spread less around the target. When the player aims the gun in first person, the gun kicks less and settles sooner. Spread, recoil and the time the recoil lasts all drop to {{ p }}% of normal.

The skill does not change the range, the reload time or the damage of a gun. How accuracy builds up from shot to shot is described on [Gunnery](/how-it-works/gunnery/).
