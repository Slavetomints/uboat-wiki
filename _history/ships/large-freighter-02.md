---
facts:
  - { what: "Crew", game: "{{ row.crew }}", real: "39, and 6 gunners", same: "yes", src: [ship-tower] }
  - { what: "Name", game: "Many countries, from {{ row.built[0].date | day }}", real: "One British ship, from December 1942 to March 1943", same: "no", src: [ship-tower] }
---
The real *Empire Tower* was launched in Scotland in 1935 as the *Roxburgh*. She broke in two in 1941 and was repaired. Under her new name she sailed for three months, until a torpedo sank her on 5 March 1943.{% src ship-tower %}
