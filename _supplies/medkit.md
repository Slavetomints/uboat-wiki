---
title: "Medkit"
data_id: "medkit"
names: ["first aid"]
---
{% assign rules = site.data.rules.data %}
## Use

One medkit is used up per treatment.

<table class="data"><thead><tr><th>Officer</th><th class="n">Treatment speed with a medkit</th></tr></thead><tbody><tr><td>Radioman</td><td class="n">×{{ rules.medkit_radioman }}</td></tr><tr><td>{{ "medical-training" | ref: "crew" }}</td><td class="n">×{{ rules.medkit_trained | num }}</td></tr></tbody></table>
