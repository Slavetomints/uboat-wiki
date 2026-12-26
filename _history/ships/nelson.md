---
facts:
  - { what: "Speed", game: "{{ row.speed_kn }} knots", real: "23 knots", same: "yes", src: [ship-nelson] }
  - { what: "Crew", game: "{{ row.crew }}", real: "1,314 to 1,361", same: "no", src: [ship-nelson] }
  - { what: "In service with Britain", game: "{% assign b = row.built | where: 'country', 'GB' | first %}{{ b.date | day }}", real: "15 August 1927. The date in the game is the launch of HMS Nelson", same: "no", src: [nhn-nelson] }
  - { what: "Main guns", game: "{% for g in row.guns %}{{ g.count }} × {{ g.name }}{% unless forloop.last %}, {% endunless %}{% endfor %}", real: "Nine of 16 inches (40.6 cm)", same: "no", src: [ship-nelson] }
---
The class had two ships, HMS *Nelson* and HMS *Rodney*.{% src ship-nelson %}
