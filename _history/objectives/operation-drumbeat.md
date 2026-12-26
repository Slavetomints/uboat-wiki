---
facts:
  - { what: "Start", game: "{{ row.start | day }}", real: "The boats sailed between 18 and 27 December 1941. The first ship was sunk on 12 January 1942", same: "yes", src: [bdu-1941-12b, wp-happy2] }
  - { what: "End", game: "{% if row.end > '1949' %}Never closes{% else %}{{ row.end | day }}{% endif %}", real: "August 1942", same: "no", src: [wp-happy2] }
  - { what: "Areas", game: "{{ row.squares | join: \", \" }}", real: "BA, BB, CA, CB and DC for the first five boats", same: "yes", src: [bdu-1942-01] }
---
Operation Drumbeat, in German Paukenschlag, was the first attack of U-boats on ships off the American coast. Only five boats took part at first.{% src bdu-1941-12b %} The United States were not ready. Ships sailed alone, and the lights of the coast showed them up at night. The attacks went on with more boats until about August 1942, when convoys had been set up along the coast.{% src wp-happy2 %}
