---
facts:
  - { what: "Speed", game: "{{ row.speed_kn }} knots", real: "30 knots", same: "yes", src: [ship-town] }
  - { what: "Crew", game: "{{ row.crew }}", real: "146", same: "yes", src: [usn-dd] }
  - { what: "In service with Britain", game: "{% assign b = row.built | where: 'country', 'GB' | first %}{{ b.date | day }}", real: "September 1940 at the earliest", same: "no", src: [ship-town] }
  - { what: "British ships at the start", game: "{% assign b = row.built | where: 'country', 'GB' | first %}{{ b.count }}", real: "Three", same: "no", src: [ship-town, usn-dd] }
---
In an agreement of 2 September 1940 the United States gave Britain 50 old destroyers. In return it got the use of British bases. The Royal Navy named the ships after towns. *Leeds*, *Lewes* and *Ludlow* came from the {{ "caldwell-class" | ref: "ships" }}.{% src ship-town usn-dd %}
