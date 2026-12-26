---
facts:
  - { what: "Speed", game: "{{ row.speed_kn }} knots", real: "33 to 48 knots, depending on the type", same: "yes", src: [ship-mtb] }
  - { what: "Irish boats at the start", game: "{% assign b = row.built | where: 'country', 'IE' | first %}{{ b.count }}", real: "Six by 1941", same: "no", src: [ship-irish] }
---
MTB is short for motor torpedo boat. Britain built many types of them.{% src ship-mtb %}
