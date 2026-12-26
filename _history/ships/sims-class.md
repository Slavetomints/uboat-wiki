---
facts:
  - { what: "Speed", game: "{{ row.speed_kn }} knots", real: "37 knots", same: "yes", src: [ship-sims] }
  - { what: "Crew", game: "{{ row.crew }}", real: "251 in the war", same: "yes", src: [ship-sims] }
  - { what: "In service with the United States", game: "{% assign b = row.built | where: 'country', 'USA' | first %}{{ b.date | day }}", real: "1 August 1939 for the first", same: "yes", src: [ship-sims] }
---
The United States built 12 destroyers of the Sims class, and five were lost.{% src ship-sims %}
