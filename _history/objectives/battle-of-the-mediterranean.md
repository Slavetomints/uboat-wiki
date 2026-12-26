---
facts:
  - { what: "Start", game: "{{ row.start | day }}", real: "Boats were sent there from September 1941", same: "no", src: [wp-med] }
  - { what: "End", game: "{% if row.end > '1949' %}Never closes{% else %}{{ row.end | day }}{% endif %}", real: "19 September 1944", same: "no", src: [wp-med] }
---
About 60 U-boats went into the Mediterranean from September 1941, and none came back out.{% src wp-med %} U-26 had been the first to enter it in the war, on its second patrol.{% src wp-u-26 %}
