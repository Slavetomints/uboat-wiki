---
facts:
  - { what: "Displacement", game: "{{ row.screen['Displacement'] | replace: ',', '.' }}", real: "314 t", same: "yes", src: [wp-type-2] }
  - { what: "Tubes and torpedoes", game: "{{ row.screen['Tubes'] | replace: ',', '.' }}, {{ row.screen['Torpedoes'] | replace: ',', '.' }} torpedoes", real: "3 in the bow, 5 torpedoes", same: "yes", src: [wp-type-2] }
  - { what: "Test depth", game: "{{ row.screen['Test depth'] | replace: ',', '.' }}", real: "150 m", same: "yes", src: [wp-type-2] }
  - { what: "Crew", game: "{{ row.screen.Crew }} on the boat screen, {{ row.crew }} in play", real: "About 25", same: "no", src: [wp-type-2] }
---
Type IID was the last and largest version of the Type II. Tanks on the outside of the hull carried more fuel, which nearly doubled the range and let the boats work around the British Isles. The propellers ran in ring-shaped nozzles to use the power better. Deutsche Werke in Kiel built 16 boats, U-137 to U-152.{% src wp-type-2 %}

A few of them fought from Lorient in the autumn of 1940. Later most were training boats.{% src wp-u-137 wp-u-138 wp-type-2 %}
