---
title: "Medkit"
data_id: "medkit"
names: ["first aid"]
---
{% assign rules = site.data.rules.data %}
## Use

An officer who treats a wounded or sick person uses one medkit for each treatment. How much faster it goes depends on who does it.

<table class="data"><thead><tr><th>Officer</th><th class="n">Treatment speed with a medkit</th></tr></thead><tbody><tr><td>Radioman</td><td class="n">×{{ rules.medkit_radioman }}</td></tr><tr><td>{{ "medical-training" | ref: "crew" }}</td><td class="n">×{{ rules.medkit_trained | num }}</td></tr></tbody></table>

How long a wounded person can wait is on [Wounds and illness](/how-it-works/wounds/).
