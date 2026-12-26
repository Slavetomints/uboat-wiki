---
facts:
  - { what: "Speed", game: "{{ row.speed_kn }} knots", real: "13 knots", same: "no", src: [ship-explorer] }
  - { what: "Crew", game: "{{ row.crew }}", real: "70, and 8 gunners", same: "no", src: [ship-explorer] }
  - { what: "Name", game: "Many countries, from {{ row.built[0].date | day }}", real: "One British ship, from 1941 to 1942", same: "no", src: [ship-explorer] }
---
The real *Empire Explorer* was built in 1925 as the *Inanda* and was rebuilt in 1941. U-575 sank her on 9 July 1942.{% src ship-explorer %}
