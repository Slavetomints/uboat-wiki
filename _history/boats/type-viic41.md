---
facts:
  - { what: "Displacement", game: "{{ row.screen['Displacement'] | replace: ',', '.' }}", real: "759 t", same: "no", src: [wp-type-7] }
  - { what: "Speed and range", game: "{{ row.screen['Speed'] | replace: ',', '.' }}, {{ row.screen['Range'] | replace: ',', '.' }}", real: "17.7 knots, 8,500 nmi", same: "yes", src: [wp-type-7] }
  - { what: "Tubes and torpedoes", game: "{{ row.screen['Tubes'] | replace: ',', '.' }}, {{ row.screen['Torpedoes'] | replace: ',', '.' }} torpedoes", real: "4 in the bow and 1 in the stern, 14 torpedoes", same: "yes", src: [wp-type-7] }
  - { what: "Test depth", game: "{{ row.screen['Test depth'] | replace: ',', '.' }}", real: "180 m, calculated", same: "no", src: [wp-type-7] }
  - { what: "Depth where the hull fails", game: "{{ row.crush | num }} m", real: "300 m, calculated", same: "yes", src: [wp-type-7] }
  - { what: "Crew", game: "{{ row.screen.Crew }} on the boat screen, {{ row.crew }} in play", real: "44 to 52", same: "no", src: [wp-type-7] }
  - { what: "Conning tower", game: "{{ row.tower }}", real: "Turm IV, on every boat that sailed from August 1943 on", same: "yes", src: [bdu-1943-12] }
  - { what: "Deck gun", game: "{{ row.screen['Deck gun'] | replace: ',', '.' }}, fitted", real: "All boats were ordered to give theirs up on 27 April 1943, before the first boat of this type entered service", same: "no", src: [bdu-1943-06, wp-type-7] }
---
Type VIIC/41 was a Type VIIC that could dive deeper. Lighter machinery saved weight, which was used for a thicker hull. Engines, speed, range and torpedoes stayed the same. 88 boats were commissioned.{% src wp-type-7 %}

The only Type VII boat that still exists is of this type: {{ "u-995" | ref: "campaigns" }} at Laboe near Kiel.{% src wp-type-7 %}
