---
facts:
  - { what: "Range", game: "{{ row.range | num }} m", real: "11,950 m", same: "yes", src: [nw-88, arm-table] }
  - { what: "Time between shots", game: "{{ row.reload | num }} seconds", real: "About 4 seconds, 15 to 18 rounds a minute", same: "no", src: [nw-88, arm-table] }
---
The 8.8 cm SK C/35 was the deck gun of the Type VII. Its story is on {{ "artillery-8-8-cm" | ref: "upgrades" }}.
