---
facts:
  - { what: "Speed", game: "{{ row.speed_kmh | num }} km/h", real: "410 km/h for the Mark X, on which it was based. The older Mark IC did 378 km/h", same: "partly", src: [raf2-t, wp-well] }
  - { what: "Radar", game: "{{ row.upgrades[0].fitted }}", real: "ASV Mark II", same: "yes", src: [how-well] }
  - { what: "Crew", game: "{{ row.crew }}", real: "5 or 6", same: "yes", src: [wp-well] }
  - { what: "Date", game: "{% assign b = row.built | where: 'country', 'GB' | first %}{{ b.date | day }}", real: "After the Mark X, which came late in 1942", same: "no", src: [how-well] }
---
The Wellington was a British bomber with two engines. The Mark XIII was a version for Coastal Command that carried torpedoes, and 844 were built.{% src how-well %}
