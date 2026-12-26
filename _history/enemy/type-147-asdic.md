---
facts:
  - { what: "In use", game: "{{ row.issued[0].date | day }}", real: "September 1943", same: "yes", src: [brown, proc-b] }
  - { what: "What it does", game: "Finds boats like the other sets, at up to {{ row.sonar_range | num }} m", real: "Measured how deep a boat was. It worked beside another set and did not search", same: "no", src: [proc-b, oeg-6] }
---
Type 147 was not made for searching. It measured the depth of a boat that another set had already found, which no earlier set could do well. It passed the depth on to the fuses of a new mortar, the Squid.{% src proc-b oeg-6 %} With it HMS *Spey* sank two U-boats within two days in February 1944.{% src oeg-6 %}
