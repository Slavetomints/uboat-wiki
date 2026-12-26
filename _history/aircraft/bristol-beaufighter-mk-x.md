---
facts:
  - { what: "Crew", game: "{{ row.crew }}", real: "2", same: "no", src: [how-beau] }
  - { what: "Guns", game: "One twin machine gun", real: "Four 20 mm cannon and one machine gun at the back", same: "no", src: [how-beauv, raf3-t] }
  - { what: "Speed", game: "{{ row.speed_kmh | num }} km/h", real: "488 km/h", same: "partly", src: [how-beauv] }
  - { what: "Range", game: "{{ row.range_km | num }} km", real: "2,366 km", same: "partly", src: [how-beauv] }
  - { what: "Depth charges", game: "Mark VII", real: "A torpedo, rockets or bombs. The official table lists no depth charges", same: "no", src: [raf3-t] }
  - { what: "Date", game: "{% assign b = row.built | where: 'country', 'GB' | first %}{{ b.date | day }}", real: "May 1943", same: "no", src: [how-beauv] }
---
The Mark X was the version of the {{ "bristol-beaufighter" | ref: "aircraft" }} made to attack ships, with a torpedo, bombs or rockets. 2,205 were built.{% src how-beauv %}
