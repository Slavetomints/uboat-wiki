---
facts:
  - { what: "Speed", game: "{{ row.speed_kn }} knots", real: "22 knots", same: "no", src: [wp-royal-oak-ship] }
  - { what: "Crew", game: "{{ row.crew }}", real: "909", same: "no", src: [wp-royal-oak-ship] }
  - { what: "In service with Britain", game: "{% assign b = row.built | where: 'country', 'GB' | first %}{{ b.date | day }}", real: "May 1916", same: "no", src: [nhn-oak] }
---
HMS *Royal Oak* was finished in May 1916{% src nhn-oak %} and had eight guns of 15 inches. {{ "u-47" | ref: "campaigns" }} sank her in Scapa Flow on 14 October 1939,{% src rn-royal-oak %} and 835 men died.{% src wp-royal-oak-ship %}
