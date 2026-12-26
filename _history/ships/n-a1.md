---
facts:
  - { what: "Speed", game: "{{ row.speed_kn }} knots", real: "10.2 knots", same: "yes", src: [ship-n3] }
  - { what: "In service with Britain", game: "{% assign b = row.built | where: 'country', 'GB' | first %}{{ b.date | day }}", real: "December 1942", same: "no", src: [ship-n3] }
  - { what: "Navies", game: "{{ row.built | map: 'name' | uniq | join: ', ' }}", real: "Britain. Later versions went to the US Army, Poland and Greece", same: "no", src: [ship-n3] }
  - { what: "Full load", game: "{{ row.full_t }} t", real: "5,202 long tons", same: "no", src: [usn-mc] }
---
The name points to the N3-S-A1, a small coal-burning coaster that the United States built for Britain. 36 were delivered between December 1942 and May 1945.{% src ship-n3 %}
