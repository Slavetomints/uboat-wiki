---
facts:
  - { what: "Pens", game: "{% assign p = 'build-helgoland-submarine-pen' | find_row: 'projects' %}{% if p.opens %}Can be built from {{ p.opens | day }}{% else %}Can be built at any time{% endif %}", real: "Begun in 1940 and finished at the end of 1941", same: "partly", src: [wp-pen, dewp-nordsee] }
  - { what: "Air raids", game: "{% if row.raid > 0 %}{{ row.raid | times: 100 | round }}% chance for each stay by day{% else %}Never{% endif %}", real: "Few until the great raid of 18 April 1945", same: "no", src: [rw-45-04, wp-heligoland] }
---
Helgoland is a small German island in the North Sea. A plan to turn it into a giant naval harbour was stopped in 1941. Forced labourers, 4,000 of them, worked on the fortress.{% src bremen-helgoland %} Its bunker for U-boats was called Nordsee III. 26 U-boats used it from January to March 1942, and after that mostly small craft.{% src dewp-nordsee %}

On 18 April 1945, 969 aircraft of the Royal Air Force dropped 4,994 tonnes of bombs on the island.{% src rw-45-04 %} The people left the island two days later.{% src bremen-helgoland %}
