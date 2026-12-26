---
facts:
  - { what: "Start", game: "{{ row.start | day }}", real: "The first convoy arrived on 31 August 1941", same: "yes", src: [wp-dervish] }
  - { what: "End", game: "{% if row.end > '1949' %}Never closes{% else %}{{ row.end | day }}{% endif %}", real: "May 1945", same: "no", src: [srh008-12] }
---
Britain and the United States sent weapons and supplies to the Soviet Union around the north of Norway. The worst loss was convoy PQ 17 in July 1942. It was told to scatter, and 24 of its merchant ships were sunk.{% src wp-pq17 %}
