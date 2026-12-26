---
facts:
  - { what: "Start", game: "{{ row.start | day }}", real: "The first U-boat used a French base on 7 July 1940", same: "yes", src: [bdu-1940-07] }
  - { what: "End", game: "{% if row.end > '1949' %}Never closes{% else %}{{ row.end | day }}{% endif %}", real: "October 1940 or the spring of 1941, depending on the source", same: "yes", src: [wp-happy1, nh-atlantic] }
---
U-boat crews called the second half of 1940 the happy time. From the new bases in France they reached the Atlantic quickly, and Britain had few escorts. From July to October 1940 they sank 282 ships of 1,489,795 GRT.{% src wp-happy1 %} The name shows only the German side. Thousands of sailors died on those ships.
