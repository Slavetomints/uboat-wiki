---
facts:
  - { what: "Speed", game: "{{ row.speed_kn }} knots", real: "18 knots", same: "yes", src: [ship-bogue] }
  - { what: "Crew", game: "{{ row.crew }}", real: "890", same: "no", src: [ship-bogue] }
  - { what: "In service with the United States", game: "{% assign b = row.built | where: 'country', 'USA' | first %}{{ b.date | day }}", real: "26 September 1942", same: "no", src: [ship-bogue] }
  - { what: "In service with Britain", game: "{% assign b = row.built | where: 'country', 'GB' | first %}{{ b.date | day }}", real: "30 September 1942", same: "no", src: [nhn-attacker] }
---
Escort carriers of the Bogue class were built on the hull of the {{ "c3" | ref: "ships" }}. 45 were built, and 34 of them went to Britain.{% src ship-bogue %} Their aircraft helped to close the gap in the middle of the Atlantic. USS *Card* and her escorts are credited with 11 U-boats.{% src ship-card %} U-549 sank USS *Block Island* on 29 May 1944.{% src ship-block %}
