---
facts:
  - { what: "Speed", game: "{{ row.speed_kn }} knots", real: "36 knots", same: "yes", src: [ship-tribal] }
  - { what: "Crew", game: "{{ row.crew }}", real: "190, or 219 on a leader", same: "partly", src: [ship-tribal] }
  - { what: "Navies", game: "{{ row.built | map: 'name' | uniq | join: ', ' }}", real: "Britain, Canada and Australia", same: "partly", src: [ship-tribal] }
---
The Tribals had more guns and fewer torpedoes than other British destroyers. 27 were built, 16 of them for the Royal Navy, and 13 were lost. U-454 sank HMS *Matabele* in 1942.{% src ship-tribal %}
