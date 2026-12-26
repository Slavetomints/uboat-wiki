---
facts:
  - { what: "Start", game: "{{ row.start | day }}", real: "The first group of boats passed Gibraltar in September 1941", same: "no", src: [bdu-1941-09] }
  - { what: "End", game: "{% if row.end > '1949' %}Never closes{% else %}{{ row.end | day }}{% endif %}", real: "19 September 1944", same: "no", src: [wp-med] }
---
About 60 U-boats went into the Mediterranean from September 1941, and none came back out.{% src wp-med %} A single boat, U-26, had been there and back late in 1939.{% src bdu-1939-12 %}
