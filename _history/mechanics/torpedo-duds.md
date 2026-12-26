---
facts:
  - { what: "Pi 1 on a good impact angle", game: "Works up to {{ 'g7a-torpedo-t1-pi1' | find_row: 'torpedoes' | map: 'contact_always' | first | num }} degrees from a square hit and never beyond {{ 'g7a-torpedo-t1-pi1' | find_row: 'torpedoes' | map: 'contact_never' | first | num }}", real: "About 40 degrees in practice, 69 by design", same: "yes", src: [uboataces-torp] }
  - { what: "The improved Pi 1", game: "Has a magnetic setting", real: "The Pi 1 of summer 1940 worked on impact only", same: "no", src: [arm-table, cb4051-arm] }
  - { what: "End of the problems with magnetic pistols", game: "Research date {% assign p = 'g7e-torpedo-t3-pi2' | find_row: 'projects' %}{{ p.date | day }}", real: "December 1942", same: "no", src: [bdu-1943-05] }
  - { what: "Torpedoes that run too deep", game: "Not in the game", real: "A main cause of failures until 1942", same: "no", src: [bdu-1940-01, bdu-1940-04b, wp-g7e] }
---
German torpedoes failed so often in the first months of the war that the U-boat command spoke of a crisis. In January 1940 it counted at least 25% of all shots as failures of the torpedo.{% src bdu-1940-01 %}

There were three faults at the same time. The magnetic pistol went off too early or not at all. The impact pistol often failed, which trials only proved in May 1940.{% src bdu-1940-05 %} And torpedoes ran deeper than set. In tests in April 1940 some that were set to 2 m ran at 3.5 to 4.7 m.{% src bdu-1940-04b %} During the invasion of Norway U-47 fired eight torpedoes at transports at anchor without any effect.{% src bdu-1940-04b %} In the autumn of 1939 the battleship HMS *Nelson* was hit by torpedoes that did not explode.{% src doenitz-1946 %}

A new impact pistol came in the summer of 1940.{% src arm-table %} The reason for the wrong depth was found in January 1942:{% src wp-g7e %} air pressure rose inside a boat that stayed under water for long, and got into the part of the torpedo that kept its depth.{% src doenitz-1946 %} A magnetic pistol that could be relied on came in December 1942.{% src bdu-1943-05 %}
