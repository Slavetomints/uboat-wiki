---
facts:
  - { what: "Start", game: "{{ row.start | day }}", real: "The first boat sailed on 18 December 1941. The first ship was sunk on 12 January 1942", same: "yes", src: [wp-happy2] }
  - { what: "End", game: "{% if row.end > '1949' %}Never closes{% else %}{{ row.end | day }}{% endif %}", real: "August 1942", same: "no", src: [wp-happy2] }
---
Operation Drumbeat, in German Paukenschlag, was the first attack of U-boats on ships off the American coast. Only five boats took part at first. The United States were not ready. Ships sailed alone, and the lights of the coast showed them up at night. The attacks went on with more boats until about August 1942, when convoys had been set up along the coast.{% src wp-happy2 %}
