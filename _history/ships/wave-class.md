---
facts:
  - { what: "Speed", game: "{{ row.speed_kn }} knots", real: "15 knots", same: "yes", src: [ship-wave] }
  - { what: "In service with Britain", game: "{% assign b = row.built | where: 'country', 'GB' | first %}{{ b.date | day }}", real: "21 July 1944 for the first", same: "no", src: [rfa-wave] }
  - { what: "Tonnage", game: "{{ row.grt }} GRT", real: "8,159 GRT", same: "no", src: [rfa-wave] }
---
The Wave class were 20 fast tankers. *Wave King* was the first.{% src rfa-wave %}
