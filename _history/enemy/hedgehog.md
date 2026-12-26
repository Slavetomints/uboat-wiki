---
facts:
  - { what: "Bombs", game: "{{ site.data.rules.data.hedgehog_bombs }}", real: "24", same: "yes", src: [brown, nw-asw] }
  - { what: "Size of the pattern", game: "{{ site.data.rules.data.hedgehog_radius }} m radius", real: "About 18 m radius", same: "yes", src: [brown] }
  - { what: "In use by Britain", game: "{% assign launcher = 'hedgehog-launcher' | find_row: 'enemy' %}{{ launcher.issued[0].date | day }}", real: "Made in numbers from late 1942, with no success before November 1942", same: "yes", src: [nw-asw] }
---
The Hedgehog threw 24 small bombs in a circle about 180 m ahead of the ship.{% src brown %} They only went off when they hit something. That kept the sea quiet, so the ship did not lose its contact, but a near miss did not frighten the crew of the U-boat either.{% src oeg-3 %}

It was tried out in 1941. At first it did badly, because it was often badly installed and looked after, and crews had no handbooks.{% src brown %} Later it was far better than depth charges. In the second half of 1944, 13 of 37 attacks by British ships succeeded.{% src brown %}
