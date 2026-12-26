---
title: "Ship Engineer"
data_id: "pyrotechnic"
names: ["Pyrotechnic", "scuttle"]
sources: {"Lead": ["text", "code"], "All": ["data", "code"]}
---
{% assign rules = site.data.rules.data %}
Torpedoes do {{ rules.pyrotechnic_percent }}% more damage. The officer has to be at the command station when the tube floods and again when the torpedo is fired.
