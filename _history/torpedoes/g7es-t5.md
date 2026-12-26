---
facts:
  - { what: "Speed", game: "{{ \"g7es-zaunkonig-torpedo-t5-pi4\" | find_row: \"torpedoes\" | map: \"settings\" | first | map: \"speed_kn\" | first }} knots", real: "24 to 25 knots", same: "yes", src: [nw-torp, bdu-1943-09] }
  - { what: "Range", game: "{{ \"g7es-zaunkonig-torpedo-t5-pi4\" | find_row: \"torpedoes\" | map: \"settings\" | first | map: \"range\" | first | num }} m", real: "5,700 m", same: "no", src: [nw-torp, arm-table] }
  - { what: "Date", game: "{% assign p = 'g7es-zaunkonig-torpedo-t5' | find_row: 'projects' %}Research date {{ p.date | day }}", real: "80 were ready on 1 August 1943. First used in September 1943", same: "no", src: [bdu-1943-09] }
  - { what: "Which ships it hears best", game: "Slow ones", real: "Fast ones. It heard a ship at 7 knots at only a fifth of the distance of one at 15 knots", same: "no", src: [oeg-15] }
  - { what: "Target", game: "Merchant ships, says the text. The data favours warships", real: "Escorts", same: "partly", src: [bdu-1943-09] }
  - { what: "Decoys", game: "None", real: "Escorts towed noisemakers from late September 1943", same: "no", src: [oeg-15] }
---
The Zaunkönig, German for wren, steered towards the noise of propellers. It was made to sink escorts. The Allies called it GNAT, for German naval acoustic torpedo. Boats first used it against the convoys ONS 18 and ON 202 in September 1943. The crews reported twelve destroyers sunk.{% src bdu-1943-09 %} The convoys had really lost three escorts and six merchant ships.{% src oeg-15 %}

The mistake had a simple cause. A crew had to dive at once after the shot, so that the torpedo would not come back to its own boat, and could only judge by the sound.{% src bdu-1943-09 %} By the end of June 1944 the command believed that 58% of 341 shots had hit and that 128 escorts and destroyers had been sunk.{% src bdu-1944-07 %} An American study after the war counted 51 probable hits, 32 of them on escorts.{% src oeg-15 %}

The answer came fast. British ships towed two noisemakers, known as Foxer, and American and Canadian ships one. They worked, but they slowed the ship down and drowned out its own sonar.{% src oeg-15 %}
