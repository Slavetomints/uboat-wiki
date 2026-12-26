---
facts:
  - { what: "Range", game: "{{ \"artillery-8-8-cm\" | find_row: \"guns\" | map: \"range\" | first | num }} m", real: "11,950 m", same: "yes", src: [nw-88] }
  - { what: "Time between shots", game: "{{ \"artillery-8-8-cm\" | find_row: \"guns\" | map: \"reload\" | first | num }} seconds", real: "About 4 seconds, 15 to 18 rounds a minute", same: "no", src: [nw-88] }
  - { what: "Use against aircraft", game: "Possible, with limited effect", real: "The barrel could only be raised to 30 degrees", same: "yes", src: [nw-88] }
  - { what: "End of its use", game: "Kept as long as the player wants", real: "Taken off from the end of 1942 on. Boats in the Mediterranean were the last to lose it", same: "no", src: [wp-type-7] }
---
The 8.8 cm SK C/35 was the deck gun of the Type VII. It was a naval gun and had nothing but the calibre in common with the well-known 88 mm anti-aircraft gun of the army and air force.{% src nw-88 %} It was meant for finishing off damaged ships without spending a torpedo. From the end of 1942 it was taken off to save weight for more guns against aircraft.{% src wp-type-7 %}
