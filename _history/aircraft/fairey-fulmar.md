---
facts:
  - { what: "Speed", game: "{{ row.speed_kmh | num }} km/h", real: "426 to 438 km/h", same: "yes", src: [how-fulmar, wp-fulmar] }
  - { what: "Range", game: "{{ row.range_km | num }} km", real: "1,255 km", same: "yes", src: [wp-fulmar] }
  - { what: "Crew", game: "{{ row.crew }}", real: "2", same: "yes", src: [how-fulmar] }
  - { what: "Guns", game: "Two quadruple mounts", real: "8 machine guns", same: "yes", src: [how-fulmar] }
  - { what: "Date", game: "{% assign b = row.built | where: 'country', 'GB' | first %}{{ b.date | day }}", real: "June 1940", same: "no", src: [how-fulmar] }
  - { what: "Built by", game: "Great Britain and the USA", real: "Great Britain only, 600 in all", same: "no", src: [how-fulmar] }
---
The Fulmar was a British fighter for aircraft carriers and carried two men. It was not made to hunt submarines.{% src how-fulmar %} It is the only aircraft on carriers in the game.{% src data %} The real escort carriers used the Swordfish, among others.{% src oeg-5 %}
