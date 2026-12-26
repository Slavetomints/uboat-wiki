---
facts:
  - { what: "Taken by Germany", game: "{{ row.owners[0].date | day }}", real: "September 1943. It was an Italian base until Italy left the war", same: "no", src: [wp-achse] }
  - { what: "Back to Italy", game: "{{ row.owners[1].date | day }}", real: "The Germans left on 23 April 1945 and American troops came the next day", same: "partly", src: [spezia] }
  - { what: "Air raids", game: "{% if row.raid > 0 %}{{ row.raid | times: 100 | round }}% chance for each stay by day{% else %}Never{% endif %}", real: "Heavy British raids in April 1943", same: "partly", src: [rw-43-04] }
---
La Spezia was a base of the Italian navy, which was allied with Germany. The 29th Flotilla was a guest here from December 1941 and moved to Toulon in August 1943.{% src wp-fl-29 %} When Italy signed an armistice in September 1943, its fleet sailed away and German troops took the base.{% src wp-achse %}
