---
facts:
  - { what: "Type", game: "{{ row.category }}", real: "Fleet carrier with an armoured deck", same: "no", src: [ship-illus] }
  - { what: "Speed", game: "{{ row.speed_kn }} knots", real: "30.5 knots", same: "yes", src: [ship-illus] }
  - { what: "Crew", game: "{{ row.crew }}", real: "1,229 to 1,400", same: "no", src: [ship-illus, nhn-class1] }
  - { what: "In service with Britain", game: "{% assign b = row.built | where: 'country', 'GB' | first %}{{ b.date | day }}", real: "25 May 1940", same: "no", src: [ship-illus] }
---
HMS *Illustrious* and her sisters were large carriers of the fleet, and not escort carriers. The class had four ships, if the changed *Indomitable* is counted.{% src ship-illus %}
