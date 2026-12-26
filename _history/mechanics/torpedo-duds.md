---
facts:
  - { what: "Pi 1 on a good impact angle", game: "Works up to {{ 'g7a-torpedo-t1-pi1' | find_row: 'torpedoes' | map: 'contact_always' | first | num }} degrees from a square hit and never beyond {{ 'g7a-torpedo-t1-pi1' | find_row: 'torpedoes' | map: 'contact_never' | first | num }}", real: "About 40 degrees in practice, 69 by design", same: "yes", src: [uboataces-torp] }
  - { what: "End of the problems with magnetic pistols", game: "Research date {% assign p = 'g7e-torpedo-t3-pi2' | find_row: 'projects' %}{{ p.date | day }}", real: "December 1942", same: "no", src: [wp-g7e] }
  - { what: "Torpedoes that run too deep", game: "Not in the game", real: "A main cause of failures until 1942", same: "no", src: [wp-g7e] }
---
German torpedoes failed so often at the start of the war that the time is known as the torpedo crisis. Both the magnetic and the impact pistol were unreliable.{% src wp-g7e %} In the autumn of 1939 the battleship HMS *Nelson* was hit by torpedoes that did not explode.{% src doenitz-1946 %}

Torpedoes also ran deeper than set. The reason was found in January 1942:{% src wp-g7e %} air pressure rose inside a boat that stayed under water for long, and got into the part of the torpedo that kept its depth.{% src doenitz-1946 %} A magnetic pistol that could be relied on came in December 1942.{% src wp-g7e %}
