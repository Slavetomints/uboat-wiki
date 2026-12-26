---
facts:
  - { what: "Taken by Germany", game: "{{ row.owners[0].date | day }}", real: "21 June 1942. It was Italian until 22 January 1941 and then held by the Allies", same: "no", src: [wp-tobruk-siege, wp-tobruk-42] }
  - { what: "Taken by Britain", game: "{{ row.owners[1].date | day }}", real: "22 January 1941, and again on 13 November 1942", same: "no", src: [wp-tobruk-siege, rw-42-11] }
---
Tobruk in Libya was an Italian port. Allied troops took it on 22 January 1941 and held it through a siege that began in April. The Axis took it on 21 June 1942 and lost it for good on 13 November.{% src wp-tobruk-siege wp-tobruk-42 rw-42-11 %}
