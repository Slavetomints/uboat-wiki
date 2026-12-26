---
facts:
  - { what: "Speed", game: "{{ row.speed_kmh | num }} km/h", real: "410 km/h for the Mark X, on which it was based. The older Mark IC did 378 km/h", same: "partly", src: [raf2-t, wp-well] }
  - { what: "Radar", game: "{{ row.upgrades[0].fitted }}", real: "ASV Mark III", same: "yes", src: [how-well] }
  - { what: "Crew", game: "{{ row.crew }}", real: "5 or 6", same: "yes", src: [wp-well] }
  - { what: "Range", game: "{{ row.range_km | num }} km", real: "About 2,590 km on patrol, worked out from official cruising speed and endurance. 4,104 km was the most an old Mark IC could do", same: "no", src: [raf3-t, wp-well] }
---
The Mark XIV was the Wellington made to hunt submarines, and 841 were built.{% src how-well %} Wellingtons were the first aircraft with the Leigh Light, a searchlight that lit up a U-boat in the last mile of an attack, where radar lost it. Four of them flew the first operation with it on 4 June 1942.{% src raf2-6 %} Those were earlier versions.
