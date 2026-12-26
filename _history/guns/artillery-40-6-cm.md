---
facts:
  - { what: "Shell calibre", game: "{{ row.calibre | num }} mm", real: "406 mm", same: "no", src: [wp-16in] }
  - { what: "Range", game: "{{ row.range | num }} m", real: "36,375 m at most", same: "no", src: [wp-16in] }
  - { what: "Time between shots", game: "{{ row.reload | num }} seconds", real: "About 30 seconds, 2 rounds a minute", same: "no", src: [wp-16in] }
---
The 16 inch Mark I was the main gun of the two battleships of the {{ "nelson" | ref: "ships" }}. It came into service in 1927.{% src wp-16in %} The game gives its gun of this name the values of a much smaller one.
