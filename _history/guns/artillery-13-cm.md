---
facts:
  - { what: "Range", game: "{{ row.range | num }} m", real: "21,397 m for the British 5.25 inch gun", same: "no", src: [nw-525] }
  - { what: "Time between shots", game: "{{ row.reload | num }} seconds", real: "7 to 9 seconds, 7 to 8 rounds a minute", same: "yes", src: [nw-525] }
---
The cruisers of the {{ "dido-class" | ref: "ships" }} were armed with 5.25 inch guns, which could also fire at aircraft.{% src nw-525 %}
