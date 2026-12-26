---
facts:
  - { what: "Speed", game: "{{ row.speed_kn }} knots", real: "12 knots", same: "yes", src: [ship-isles] }
  - { what: "Crew", game: "{{ row.crew }}", real: "40", same: "yes", src: [ship-isles] }
  - { what: "Navies", game: "{{ row.built | map: 'name' | uniq | join: ', ' }}", real: "Britain, Canada and New Zealand", same: "partly", src: [ship-isles] }
---
Isles-class trawlers swept mines and guarded harbours. 145 were built, and 197 together with very similar classes. 23 were lost.{% src ship-isles %}
