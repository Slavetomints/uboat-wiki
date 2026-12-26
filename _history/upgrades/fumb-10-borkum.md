---
facts:
  - { what: "Date", game: "{% assign p = row.project | find_row: 'projects' %}Research date {{ p.date | day }}", real: "Summer 1943", same: "no", src: [srh025] }
  - { what: "Range", game: "Shorter than the Metox", real: "About a quarter as effective as the Wanze, which replaced the Metox", same: "partly", src: [srh025] }
  - { what: "Radiation", game: "None", real: "None worth mentioning", same: "yes", src: [srh025] }
  - { what: "Shortest wave", game: "{{ row.stats.RadarDetectorWavelength | num }} cm", real: "75 cm", same: "no", src: [srh025, oeg-6] }
---
The Borkum was a simple receiver made in a hurry in the summer of 1943, when the command believed that the radiation of the Metox gave boats away. It was mostly a spare for the better Wanze of the same time, which the game leaves out.{% src srh025 %} Neither could hear the 10 cm radar that was the real cause of the losses.{% src srh025 %} The story of the Metox is on {{ "fumb-1-metox" | ref: "upgrades" }}.
