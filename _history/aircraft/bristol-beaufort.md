---
facts:
  - { what: "Crew", game: "{{ row.crew }}", real: "4", same: "no", src: [how-beaufort] }
  - { what: "Speed", game: "{{ row.speed_kmh | num }} km/h", real: "418 to 437 km/h", same: "no", src: [how-beaufort, wp-beaufort] }
  - { what: "Range", game: "{{ row.range_km | num }} km", real: "1,666 km by one source, 2,575 km by another", same: "unclear", src: [how-beaufort, wp-beaufort] }
  - { what: "Weapons", game: "Bombs and depth charges", real: "Bombs or one torpedo", same: "no", src: [raf1-t] }
  - { what: "Date", game: "{% assign b = row.built | where: 'country', 'GB' | first %}{{ b.date | day }}", real: "January 1940", same: "no", src: [wp-beaufort] }
---
The Beaufort was the main torpedo bomber of Coastal Command from 1940 to 1943.{% src how-beaufort %} It attacked ships and laid mines, and hunting U-boats was not its work.
