---
facts:
  - { what: "Speed", game: "{{ row.speed_kn }} knots", real: "23.5 knots", same: "yes", src: [cf-b1] }
  - { what: "Crew", game: "{{ row.crew }}", real: "94", same: "no", src: [cf-b1] }
  - { what: "In service with Japan", game: "{% assign b = row.built | where: 'country', 'JP' | first %}{{ b.date | day }}", real: "The first was finished in 1940 and the last in 1943", same: "no", src: [cf-b1] }
  - { what: "Ships", game: "{{ row.built[0].count }}", real: "20", same: "yes", src: [cf-b1] }
---
The B1 was the most common type of Japanese submarine. It carried a small seaplane. All but I-36 were lost.{% src cf-b1 %} I-29 met a U-boat near Madagascar in 1943.{% src ktb-u-180-1 %}
