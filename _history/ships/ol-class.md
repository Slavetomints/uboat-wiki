---
facts:
  - { what: "Speed", game: "{{ row.speed_kn }} knots", real: "10 to 11 knots", same: "yes", src: [rfa-ol, ship-ol] }
  - { what: "Crew", game: "{{ row.crew }}", real: "43", same: "yes", src: [ship-ol] }
  - { what: "Ships at the start", game: "{{ row.built[0].count }}", real: "Six", same: "no", src: [rfa-ol] }
  - { what: "Tonnage", game: "{{ row.grt }} GRT", real: "6,470 to 7,073 GRT", same: "no", src: [rfa-ol] }
---
The six oilers of the Ol class were finished between 1917 and 1922. Aircraft sank *Oleander* off Norway in 1940 and *Olna* off Crete in 1941.{% src rfa-ol %}
