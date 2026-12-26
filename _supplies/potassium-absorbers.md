---
title: "Potassium absorbers"
data_id: "potassium-absorbers"
names: ["oxygen", "CO2"]
sources: { Use: [data, code, sums] }
---
{% assign rules = site.data.rules.data %}
## Use

Absorbers clean the air of a boat that is under water, so it can stay down longer. They are put in the [ventilation](/stations/ventilation/), and only work while the ventilation is on.

One unit lasts {{ rules.absorber_seconds }} seconds and gives back {{ rules.absorber_air_percent }}% of the boat's air. On Realistic travel that is what one person breathes in about {{ rules.absorber_hours }} hours.

How long the air lasts without them is on [Air on board](/how-it-works/air/).
