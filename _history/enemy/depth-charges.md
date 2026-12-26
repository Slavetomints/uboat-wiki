---
facts:
  - { what: "Deepest setting in 1939", game: "{{ 'mark-vii-depth-charge' | find_row: 'enemy' | map: 'max_depth' | first | round }} m", real: "About 91 m", same: "no", src: [nw-asw] }
  - { what: "Blast", game: "{{ 'mark-vii-depth-charge' | find_row: 'enemy' | map: 'blast' | first | num }} m and more", real: "Deadly within 6 to 8 m, serious damage to about 16 m", same: "no", src: [brown] }
  - { what: "Creeping attacks", game: "Not in the game", real: "From late 1943 one ship guided another over a deep boat", same: "no", src: [oeg-6] }
---
Depth charges were the main weapon against submerged U-boats for most of the war, but few attacks succeeded. British figures for the second half of 1943 count 15 successes in 401 attacks. For the first half of 1944 it was 30 in 404.{% src brown %} The {{ "hedgehog-launcher" | ref: "enemy" }} did much better in the last year of the war.

A charge had to go off very close. The navy believed at first that 9 m was enough to sink a boat, but 6 m was nearer the truth.{% src brown %} The first ones could be set to 300 feet, about 91 m,{% src nw-asw %} and U-boats often went deeper. Later settings went down to about 270 m near the end of the war.{% src wp-dc %} The dates of the steps in between are not clear from the sources used here.
