---
facts:
  - { what: "Speed", game: "{{ row.speed_kn }} knots", real: "32.25 to 33 knots", same: "yes", src: [ship-dido, nhn-class2] }
  - { what: "Crew", game: "{{ row.crew }}", real: "487 to 550", same: "no", src: [ship-dido, nhn-class2] }
  - { what: "In service with Britain", game: "{% assign b = row.built | where: 'country', 'GB' | first %}{{ b.date | day }}", real: "24 May 1940", same: "yes", src: [ship-dido] }
---
The Dido class were 16 light cruisers made to fight aircraft. Five were lost.{% src ship-dido %}
