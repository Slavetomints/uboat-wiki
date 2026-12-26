---
title: "Snorkel"
data_id: "snorkel"
names: ["schnorchel"]
---
{% assign rules = site.data.rules.data %}
The mast is up while the ordered depth is between the surface and {{ rules.snorkel_depth }} m. Deeper than that it does not work.

A radar has to have a wavelength of {{ rules.mast_cm }} cm or shorter to see the mast. That leaves {% for r in site.data.enemy_tech.data %}{% if r.wavelength_cm and r.wavelength_cm <= rules.mast_cm %}{{ r.id | ref: "enemy" }}{% endif %}{% endfor %}, carried by aircraft. More on [Radar and detectors](/how-it-works/radar-warning/).
