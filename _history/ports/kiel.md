---
facts:
  - { what: "Pens", game: "No project for them", real: "Two bunkers, Kilian and Konrad", same: "no", src: [dewp-kilian, wp-pen] }
  - { what: "Air raids", game: "{% if row.raid > 0 %}{{ row.raid | times: 100 | round }}% chance for each stay by day{% else %}Never{% endif %}", real: "90 raids from July 1940 to May 1945", same: "no", src: [dewp-raids-kiel] }
---
Kiel was the home of the first U-boat flotillas before the war.{% src wp-fl-1 %} Three large shipyards on the east shore built and repaired ships and submarines,{% src dewp-raids-kiel %} and the 5th Flotilla trained new crews here from June 1941.{% src wp-fl-5 %} Forced labourers built the bunker Kilian from 1941 to 1943.{% src dewp-kilian %}

Almost 3,000 people died in the air raids on the city.{% src dewp-raids-kiel %} In April 1945 the raids sank six U-boats in one night and the cruiser *Admiral Scheer* a few days later.{% src rw-45-04 %}
