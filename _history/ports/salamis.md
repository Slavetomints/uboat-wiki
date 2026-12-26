---
facts:
  - { what: "Taken by Germany", game: "{{ row.owners[0].date | day }}", real: "The Germans reached Athens on 27 April 1941. No exact day for Salamis was found", same: "unclear", src: [wp-greece-occ, wp-salamis] }
  - { what: "Back to Greece", game: "{{ row.owners[1].date | day }}", real: "Piraeus was given up on 12 October 1944, and the Greek government returned on 18 October", same: "partly", src: [rw-44-10, wp-greece-occ] }
  - { what: "Air raids", game: "{% if row.raid > 0 %}{{ row.raid | times: 100 | round }}% chance for each stay by day{% else %}Never{% endif %}", real: "An American raid on 15 September 1944", same: "no", src: [rw-44-09] }
---
German aircraft sank several ships here in April 1941, among them two old battleships.{% src wp-salamis %} The 23rd Flotilla was based at Salamis from September 1941. In May 1942 it became part of the 29th.{% src wp-fl-23 %}
