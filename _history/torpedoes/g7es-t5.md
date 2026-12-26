---
facts:
  - { what: "Speed", game: "{{ \"g7es-zaunkonig-torpedo-t5-pi4\" | find_row: \"torpedoes\" | map: \"settings\" | first | map: \"speed_kn\" | first }} knots", real: "24 to 25 knots", same: "yes", src: [nw-torp] }
  - { what: "Range", game: "{{ \"g7es-zaunkonig-torpedo-t5-pi4\" | find_row: \"torpedoes\" | map: \"settings\" | first | map: \"range\" | first | num }} m", real: "5,700 m", same: "no", src: [nw-torp] }
  - { what: "Date", game: "{% assign p = 'g7es-zaunkonig-torpedo-t5' | find_row: 'projects' %}Research date {{ p.date | day }}", real: "August 1943", same: "no", src: [wp-g7es] }
  - { what: "Which ships it hears best", game: "Slow ones", real: "Fast ones. It heard a ship at 7 knots at only a fifth of the distance of one at 15 knots", same: "no", src: [oeg-15] }
  - { what: "Target", game: "Merchant ships, says the text. The data favours warships", real: "Escorts", same: "partly", src: [oeg-15] }
  - { what: "Decoys", game: "None", real: "Escorts towed noisemakers from late September 1943", same: "no", src: [oeg-15] }
---
The Zaunkönig, German for wren, steered towards the noise of propellers. It was made to sink escorts. The Allies called it GNAT, for German naval acoustic torpedo. Boats first used it in numbers against the convoys ONS 18 and ON 202 in September 1943, which lost three escorts and six merchant ships. An American study after the war counted 51 probable hits, 32 of them on escorts.{% src oeg-15 %}

The answer came fast. British ships towed two noisemakers, known as Foxer, and American and Canadian ships one. They worked, but they slowed the ship down and drowned out its own sonar.{% src oeg-15 %}
