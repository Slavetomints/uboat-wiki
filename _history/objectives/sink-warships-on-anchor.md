---
facts:
  - { what: "Mission", game: "Sink a battleship in Scapa Flow", real: "U-47 sank HMS Royal Oak there on 14 October 1939", same: "yes", src: [ktb-u-47-2] }
  - { what: "Open until", game: "{% if row.end > '1949' %}Never closes{% else %}{{ row.end | day }}{% endif %}", real: "A single night", same: "no", src: [ktb-u-47-2] }
---
{{ "u-47" | ref: "campaigns" }} left Kiel on 8 October 1939 and slipped into Scapa Flow after midnight on 14 October. Dönitz had chosen the way in from aerial photographs, which showed a gap between the ships sunk to block it. The second salvo sank the battleship HMS *Royal Oak*,{% src ktb-u-47-2 rn-royal-oak %} and 835 men died.{% src wp-royal-oak-ship %}
