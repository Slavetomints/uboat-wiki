---
facts:
  - { what: "Taken by Germany", game: "{{ row.owners[0].date | day }}", real: "4 June 1940", same: "yes", src: [rw-40-06] }
  - { what: "Back to France", game: "{{ row.owners[1].date | day }}", real: "May 1945. The garrison held out until the end of the war", same: "no", src: [wp-dunkirk, rw-45-05] }
---
The British and French troops surrounded at Dunkirk were taken off by sea until 4 June 1940.{% src rw-40-06 %} In September 1944 Canadian troops closed in on the town but did not storm it. The German garrison gave up to a Czechoslovak brigade in May 1945.{% src wp-dunkirk %}
