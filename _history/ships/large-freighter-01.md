---
facts:
  - { what: "Crew", game: "{{ row.crew }}", real: "31, and 6 gunners", same: "yes", src: [ship-bell] }
  - { what: "Name", game: "Many countries, from {{ row.built[0].date | day }}", real: "One British ship, from 1941 to 1942", same: "no", src: [ship-bell] }
---
The game uses the name of one ship for a common type of small freighter. The real *Empire Bell* was built in Sweden in 1930 as the passenger ship *Belgia*. From 1941 she carried coal for Britain. U-442 sank her on 25 September 1942.{% src ship-bell %}
