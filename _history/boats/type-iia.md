---
facts:
  - { what: "Displacement, length and speed", game: "{{ row.screen['Displacement'] | replace: ',', '.' }}, {{ row.screen['Length'] | replace: ',', '.' }}, {{ row.screen['Speed'] | replace: ',', '.' }}", real: "254 t, 40.90 m, 13 knots", same: "yes", src: [wp-type-2] }
  - { what: "Tubes and torpedoes", game: "{{ row.screen['Tubes'] | replace: ',', '.' }}, {{ row.screen['Torpedoes'] | replace: ',', '.' }} torpedoes", real: "3 in the bow, 5 torpedoes", same: "yes", src: [wp-type-2] }
  - { what: "Test depth", game: "{{ row.screen['Test depth'] | replace: ',', '.' }}", real: "150 m", same: "yes", src: [wp-type-2] }
  - { what: "Crew", game: "{{ row.screen.Crew }} on the boat screen, {{ row.crew }} in play", real: "About 25", same: "no", src: [wp-type-2] }
  - { what: "Deck gun", game: "{{ row.screen['Deck gun'] | replace: ',', '.' }}", real: "None. The 20 mm gun was for use against aircraft", same: "partly", src: [wp-type-2, cb4051] }
---
Type II was a small coastal submarine and the first U-boat type built for the navy of Nazi Germany. The Treaty of Versailles had forbidden Germany to have submarines, so the design was tried out abroad first, with the Finnish submarine *Vesikko*. Deutsche Werke in Kiel built the six boats of Type IIA, U-1 to U-6, in 1934 and 1935.{% src wp-type-2 %}

Life on board was cramped. Most of the crew lived in the bow around the spare torpedoes and shared 12 bunks, with four more behind the engines. After the first years of the war the boats were mostly used to train crews.{% src wp-type-2 %}
