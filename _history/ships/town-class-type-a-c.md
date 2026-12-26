---
facts:
  - { what: "Speed", game: "{{ row.speed_kn }} knots", real: "28.5 to 29.75 knots, depending on the type", same: "yes", src: [ship-town] }
  - { what: "Crew", game: "{{ row.crew }}", real: "146", same: "yes", src: [ship-town] }
  - { what: "In service with Britain", game: "{% assign b = row.built | where: 'country', 'GB' | first %}{{ b.date | day }}", real: "September 1940", same: "no", src: [ship-town] }
  - { what: "British ships at the start", game: "{% assign b = row.built | where: 'country', 'GB' | first %}{{ b.count }}", real: "50 were handed over in all", same: "no", src: [ship-town] }
  - { what: "In service with the Soviet Union", game: "{% assign b = row.built | where: 'country', 'USSR' | first %}{{ b.date | day }}", real: "June to August 1944", same: "no", src: [ship-town] }
---
In an agreement of 2 September 1940 the United States gave Britain 50 old destroyers. In return it got the use of British bases. The Royal Navy named the ships after towns. One gun and half of the torpedo tubes were taken off to keep them steady. Ten were lost. Nine went on to the Soviet Navy in 1944.{% src ship-town %}
