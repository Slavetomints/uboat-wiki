---
facts:
  - { what: "Speed", game: "{{ row.speed_kn }} knots", real: "27.5 knots for the first type", same: "yes", src: [ship-hunt] }
  - { what: "Crew", game: "{{ row.crew }}", real: "146 for the first type", same: "yes", src: [ship-hunt] }
  - { what: "In service with Britain", game: "{% assign b = row.built | where: 'country', 'GB' | first %}{{ b.date | day }}", real: "23 March 1940", same: "no", src: [nhn-atherstone] }
  - { what: "In service with Norway", game: "{% assign b = row.built | where: 'country', 'NO' | first %}{{ b.date | day }}", real: "Before April 1943, when the Eskdale was lost", same: "no", src: [ship-hunt] }
  - { what: "Navies", game: "{{ row.built | map: 'name' | uniq | join: ', ' }}", real: "Greece also had some", same: "partly", src: [ship-hunt] }
---
The Hunts were small destroyers for escort work. 86 were built and 23 were lost. They served mostly in the North Sea, the Channel and the Mediterranean. U-652 sank HMS *Heythrop* and U-77 sank HMS *Grove*.{% src ship-hunt %}
