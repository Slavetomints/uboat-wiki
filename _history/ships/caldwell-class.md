---
facts:
  - { what: "Speed", game: "{{ row.speed_kn }} knots", real: "30 to 32 knots", same: "yes", src: [ship-caldwell] }
  - { what: "Crew", game: "{{ row.crew }}", real: "146", same: "yes", src: [ship-caldwell] }
---
The Caldwell class were six destroyers that came before the {{ "wickes-class" | ref: "ships" }}.{% src ship-caldwell %} Three of them went to Britain in 1940 and are the {{ "town-class-type-d" | ref: "ships" }} in the game.{% src usn-dd %}
