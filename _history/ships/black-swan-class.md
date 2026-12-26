---
facts:
  - { what: "Type", game: "{{ row.category }}", real: "Sloop", same: "no", src: [ship-swan] }
  - { what: "Speed", game: "{{ row.speed_kn }} knots", real: "19.25 to 20 knots", same: "yes", src: [ship-swan] }
  - { what: "Crew", game: "{{ row.crew }}", real: "180 to 192", same: "no", src: [ship-swan] }
  - { what: "In service with Britain", game: "{% assign b = row.built | where: 'country', 'GB' | first %}{{ b.date | day }}", real: "The first ship entered service on 3 November 1939", same: "no", src: [ship-swan] }
  - { what: "Navies", game: "{{ row.built | map: 'name' | uniq | join: ', ' }}", real: "Britain and British India", same: "partly", src: [ship-swan] }
---
The Black Swans were sloops, which are slower than destroyers and built for escort work. 37 were built and six were lost. They took part in sinking about 30 U-boats.{% src ship-swan %} HMS *Starling* alone is credited with 14.{% src ship-starling %}
