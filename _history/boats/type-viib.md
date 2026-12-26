---
facts:
  - { what: "Displacement", game: "{{ row.screen['Displacement'] | replace: ',', '.' }}", real: "753 t", same: "no", src: [wp-type-7] }
  - { what: "Length", game: "{{ row.screen['Length'] | replace: ',', '.' }}", real: "66.5 m", same: "no", src: [wp-type-7] }
  - { what: "Speed", game: "{{ row.screen['Speed'] | replace: ',', '.' }}", real: "17.9 knots", same: "no", src: [wp-type-7] }
  - { what: "Range", game: "{{ row.screen['Range'] | replace: ',', '.' }}", real: "8,700 nmi", same: "no", src: [wp-type-7] }
  - { what: "Tubes and torpedoes", game: "{{ row.screen['Tubes'] | replace: ',', '.' }}, {{ row.screen['Torpedoes'] | replace: ',', '.' }} torpedoes", real: "4 in the bow and 1 in the stern, 14 torpedoes", same: "yes", src: [wp-type-7] }
  - { what: "Test depth", game: "{{ row.screen['Test depth'] | replace: ',', '.' }}", real: "150 m, calculated", same: "no", src: [wp-type-7] }
  - { what: "Depth where the hull fails", game: "{{ row.crush | num }} m", real: "250 m, calculated", same: "yes", src: [wp-type-7] }
  - { what: "Crew", game: "{{ row.screen.Crew }} on the boat screen, {{ row.crew }} in play", real: "44 to 48", same: "no", src: [wp-type-7] }
  - { what: "Other conning towers", game: "None", real: "U-73 got the tower with Breda guns that was made for the Mediterranean", same: "no", src: [amp-vii] }
---
Type VIIB was the improved form of the first Type VII. It had more fuel, more power and a second rudder, which made it faster and gave it more range. 24 boats were built and commissioned.{% src wp-type-7 %} Many of the best-known boats of the first war years were of this type, among them {{ "u-47" | ref: "campaigns" }} and {{ "u-48" | ref: "campaigns" }}.

The boat screen of the game shows the figures of the Type VIIC for this boat, so its size, speed and range are slightly off.{% src wp-type-7 data %}
