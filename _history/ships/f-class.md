---
facts:
  - { what: "Speed", game: "{{ row.speed_kn }} knots", real: "35.5 knots", same: "yes", src: [ship-ef] }
  - { what: "Crew", game: "{{ row.crew }}", real: "145, or 175 on a leader", same: "yes", src: [ship-ef] }
  - { what: "British ships at the start", game: "{% assign b = row.built | where: 'country', 'GB' | first %}{{ b.count }}", real: "9 of each class were built", same: "no", src: [ship-ef] }
---
The E and F classes were 18 destroyers of the Royal Navy, finished in 1934 and 1935. Ten were lost.{% src ship-ef %} *Faulknor*, *Firedrake* and *Foxhound* of the F class sank U-39 on 14 September 1939. It was the first U-boat lost in the war.{% src ship-ef %}
