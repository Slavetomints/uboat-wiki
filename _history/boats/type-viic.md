---
facts:
  - { what: "Displacement, speed and range", game: "{{ row.screen['Displacement'] | replace: ',', '.' }}, {{ row.screen['Speed'] | replace: ',', '.' }}, {{ row.screen['Range'] | replace: ',', '.' }}", real: "769 t, 17.7 knots, 8,500 nmi", same: "yes", src: [wp-type-7] }
  - { what: "Tubes and torpedoes", game: "{{ row.screen['Tubes'] | replace: ',', '.' }}, {{ row.screen['Torpedoes'] | replace: ',', '.' }} torpedoes", real: "4 in the bow and 1 in the stern, 14 torpedoes", same: "yes", src: [wp-type-7] }
  - { what: "Test depth", game: "{{ row.screen['Test depth'] | replace: ',', '.' }}", real: "100 m in the design and 105 m in the test dock. 150 m by later calculation. Commanders went to about 200 m under attack", same: "no", src: [manual-viic, wp-type-7, cb4051-diving] }
  - { what: "Depth where the hull fails", game: "{{ row.crush | num }} m", real: "250 m, calculated. Some boats came back from deeper", same: "yes", src: [wp-type-7, cb4051-diving] }
  - { what: "Crew", game: "{{ row.screen.Crew }} on the boat screen, {{ row.crew }} in play", real: "44 to 52", same: "no", src: [wp-type-7] }
  - { what: "Toilets", game: "One by the galley and one in the forward battery room", real: "The same places", same: "yes", src: [manual-viic] }
  - { what: "Galley, radio room and listening room", game: "See the interior", real: "The same compartments", same: "yes", src: [manual-viic] }
---
Type VIIC was the most common U-boat of the war. It was a slightly longer Type VIIB with room for better listening gear. 577 boats were commissioned.{% src wp-type-7 %}

One of them, U-570, surrendered to a British aircraft in August 1941 and was examined closely. The American report counted 28 bunks for a crew of 40 to 50 men,{% src u570-oni %} and the British one describes an electric galley with three hot plates and a very small oven.{% src u570-british %}

How deep a boat could go was never a fixed number. The German manual of 1940 gives a design depth of 100 m and a test at 105 m, and leaves the line for the greatest allowed depth empty.{% src manual-viic %} German designers reckoned with a safety factor of 2.5, so the hull should have failed at about 250 m.{% src wp-type-7 %} British intelligence found that most commanders took 200 m as the safe limit under attack, and had good evidence of a boat that came back from about 340 m in 1943.{% src cb4051-diving %}
