---
facts:
  - { what: "Speed", game: "{{ row.speed_kn }} knots", real: "18 knots for the three British ones, 10 for the common American type", same: "partly", src: [ship-lst1] }
  - { what: "Crew", game: "{{ row.crew }}", real: "169 on the British ones", same: "no", src: [ship-lst1] }
  - { what: "In service with Britain", game: "{% assign b = row.built | where: 'country', 'GB' | first %}{{ b.date | day }}", real: "Early 1943", same: "no", src: [ship-lst1] }
  - { what: "Navies", game: "{{ row.built | map: 'name' | uniq | join: ', ' }}", real: "The fast type was only British", same: "partly", src: [ship-lst1] }
---
LST is short for landing ship, tank. It could run up on a beach and unload tanks through its bow. The numbers in the game fit the Boxer class, of which Britain built three.{% src ship-lst1 %} The common type was American and much slower. About 1,051 were built.{% src ship-lst %}
