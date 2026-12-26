---
facts:
  - { what: "Date", game: "{% assign p = row.project | find_row: 'projects' %}Research date {{ p.date | day }}", real: "Tested on U-194 in February 1943, in service 1943 and 1944", same: "no", src: [bauer-ghg] }
  - { what: "Hydrophones", game: "48", real: "48", same: "yes", src: [uboataces-hydro] }
  - { what: "Blind angle", game: "60 degrees astern, says the game's text", real: "60 degrees astern", same: "yes", src: [bauer-ghg] }
  - { what: "Range against the {{ \"ghg\" | ref: \"upgrades\" }}", game: "{{ row.stats.HydrophoneRange | divided_by: 1000 | num }} km against {{ \"ghg\" | find_row: \"upgrades\" | map: \"stats\" | map: \"HydrophoneRange\" | first | divided_by: 1000 | num }} km", real: "About 70% more", same: "no", src: [bauer-ghg] }
---
The Balkongerät had its receivers in a flat housing under the bow that looked like a balcony. It was built into all boats of Type XXI and into some of Type VII.{% src uboataces-hydro %}
