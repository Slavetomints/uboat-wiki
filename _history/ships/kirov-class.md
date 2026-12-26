---
facts:
  - { what: "Speed", game: "{{ row.speed_kn }} knots", real: "36 knots", same: "yes", src: [ship-kirov] }
  - { what: "Crew", game: "{{ row.crew }}", real: "872", same: "no", src: [ship-kirov] }
  - { what: "Ships at the start", game: "{{ row.built[0].count }}", real: "One in 1938, and six by December 1944", same: "no", src: [ship-kirov] }
---
*Kirov* entered service on 26 September 1938. Five more followed, and the last two were built in the Far East.{% src ship-kirov %}
