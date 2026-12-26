---
facts:
  - { what: "Speed", game: "{{ row.speed_kn }} knots", real: "12.5 knots", same: "no", src: [ship-hdml] }
  - { what: "Crew", game: "{{ row.crew }}", real: "12", same: "yes", src: [ship-hdml] }
  - { what: "British ships at the start", game: "{% assign b = row.built | where: 'country', 'GB' | first %}{{ b.count }}", real: "486 were built in all, and the design dates from early 1939", same: "no", src: [ship-hdml] }
---
HDML is short for harbour defence motor launch. It was a slow wooden boat with depth charges that guarded harbours.{% src ship-hdml %} In the game it has the speed, weight and crew of the {{ "mtb" | ref: "ships" }}.
