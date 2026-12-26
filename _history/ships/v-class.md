---
facts:
  - { what: "Speed", game: "{{ row.speed_kn }} knots", real: "32 to 34 knots", same: "no", src: [ship-vw] }
  - { what: "Crew", game: "{{ row.crew }}", real: "110 to 134", same: "yes", src: [ship-vw] }
  - { what: "Ships at the start", game: "{{ row.built[0].count }}", real: "67 were built, but some served with Australia", same: "partly", src: [ship-vw] }
---
The game means the V and W class, built from 1916 to 1924. Many of these old destroyers were rebuilt as escorts for convoys.{% src ship-vw %}
