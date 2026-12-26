---
facts:
  - { what: "Range", game: "{{ \"artillery-8-8-cm\" | find_row: \"guns\" | map: \"range\" | first | num }} m", real: "11,950 m", same: "yes", src: [nw-88] }
  - { what: "Time between shots", game: "{{ \"artillery-8-8-cm\" | find_row: \"guns\" | map: \"reload\" | first | num }} seconds", real: "About 4 seconds, 15 to 18 rounds a minute", same: "no", src: [nw-88, arm-table] }
  - { what: "Use against aircraft", game: "Possible, with limited effect", real: "The barrel could only be raised to 30 degrees. Shells with time fuses for it were issued in January 1943", same: "yes", src: [nw-88, bdu-1943-06] }
  - { what: "End of its use", game: "Kept as long as the player wants", real: "All boats had to give it up on 27 April 1943, except on request in the North Sea and the Mediterranean", same: "no", src: [bdu-1943-06] }
---
The 8.8 cm SK C/35 was the deck gun of the Type VII. It was a naval gun and had nothing but the calibre in common with the well-known 88 mm anti-aircraft gun of the army and air force.{% src nw-88 %} It was used in the first years of the war against ships that sailed alone. Once merchant ships were armed and sailed in convoys, there was little use for it, and on 27 April 1943 the command ordered all boats to give it up.{% src bdu-1943-06 %}
