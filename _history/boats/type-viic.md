---
facts:
  - { what: "Displacement, speed and range", game: "{{ row.screen['Displacement'] | replace: ',', '.' }}, {{ row.screen['Speed'] | replace: ',', '.' }}, {{ row.screen['Range'] | replace: ',', '.' }}", real: "769 t, 17.7 knots, 8,500 nmi", same: "yes", src: [wp-type-7] }
  - { what: "Tubes and torpedoes", game: "{{ row.screen['Tubes'] | replace: ',', '.' }}, {{ row.screen['Torpedoes'] | replace: ',', '.' }} torpedoes", real: "4 in the bow and 1 in the stern, 14 torpedoes", same: "yes", src: [wp-type-7] }
  - { what: "Test depth", game: "{{ row.screen['Test depth'] | replace: ',', '.' }}", real: "100 m in the design. 150 m by calculation", same: "no", src: [wp-type-7] }
  - { what: "Depth where the hull fails", game: "{{ row.crush | num }} m", real: "250 m, calculated", same: "yes", src: [wp-type-7] }
  - { what: "Crew", game: "{{ row.screen.Crew }} on the boat screen, {{ row.crew }} in play", real: "44 to 52", same: "no", src: [wp-type-7] }
---
Type VIIC was the most common U-boat of the war. It was a slightly longer Type VIIB with room for better listening gear. 577 boats were commissioned.{% src wp-type-7 %}

German designers reckoned with a safety factor of 2.5. The Type VIIC was designed for 100 m, so its hull should have failed at about 250 m.{% src wp-type-7 %}
