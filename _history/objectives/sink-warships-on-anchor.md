---
facts:
  - { what: "Mission", game: "Sink a battleship in Scapa Flow", real: "U-47 sank HMS Royal Oak there on 14 October 1939", same: "yes", src: [rn-royal-oak] }
  - { what: "Open until", game: "{% if row.end > '1949' %}Never closes{% else %}{{ row.end | day }}{% endif %}", real: "A single night", same: "no", src: [rn-royal-oak] }
---
{{ "u-47" | ref: "campaigns" }} left port on 8 October 1939 and got into Scapa Flow on 14 October.{% src wp-u-47 %} It sank the battleship HMS *Royal Oak*,{% src rn-royal-oak %} and 835 men died.{% src wp-royal-oak-ship %}
