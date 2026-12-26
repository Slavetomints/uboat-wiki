---
facts:
  - { what: "Range", game: "{{ row.range | num }} m", real: "37,800 m", same: "no", src: [nw-180] }
  - { what: "Time between shots", game: "{{ row.reload | num }} seconds", real: "About 15 seconds, 4 rounds a minute", same: "no", src: [nw-180] }
---
The Soviet cruisers of the {{ "kirov-class" | ref: "ships" }} carried guns of 180 mm, a size that no other navy used at the time.{% src nw-180 %}
