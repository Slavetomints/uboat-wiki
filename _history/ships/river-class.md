---
facts:
  - { what: "Type", game: "{{ row.category }}", real: "Frigate", same: "no", src: [ship-river] }
  - { what: "Speed", game: "{{ row.speed_kn }} knots", real: "20 to 20.5 knots", same: "yes", src: [ship-river] }
  - { what: "Crew", game: "{{ row.crew }}", real: "107", same: "yes", src: [ship-river] }
  - { what: "In service with Britain", game: "{% assign b = row.built | where: 'country', 'GB' | first %}{{ b.date | day }}", real: "By July 1942", same: "no", src: [nhn-uboats3] }
  - { what: "Navies", game: "{{ row.built | map: 'name' | uniq | join: ', ' }}", real: "Many were Canadian", same: "partly", src: [nhn-river] }
---
The River class was a larger and faster escort than the {{ "flower-class" | ref: "ships" }}. 151 were launched between 1941 and 1944.{% src ship-river %} HMS *Spey* took part in sinking U-136 on 11 July 1942.{% src nhn-uboats3 %}
