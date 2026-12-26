---
facts:
  - { what: "Date", game: "{% assign p = row.project | find_row: 'projects' %}Research date {{ p.date | day }}", real: "Designed after 14 November 1942 and fitted from December 1942", same: "no", src: [bdu-1943-06] }
  - { what: "Guns", game: "Two 20 mm guns, one on the tower and one on a platform", real: "The same", same: "yes", src: [bdu-1943-06] }
---
Turm II was a stopgap. Better guns were on order in November 1942 but not ready, so boats got a second platform with a single 20 mm gun. It was fitted in large numbers from December 1942 until {{ "turm-iv" | ref: "upgrades" }} replaced it.{% src bdu-1943-06 %}
