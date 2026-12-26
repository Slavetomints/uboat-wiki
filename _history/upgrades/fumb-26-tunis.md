---
facts:
  - { what: "Date", game: "{% assign p = row.project | find_row: 'projects' %}Research date {{ p.date | day }}", real: "May to June 1944", same: "no", src: [srh025] }
  - { what: "What it hears", game: "{{ row.stats.RadarDetectorWavelength | num }} cm and longer", real: "About 3 cm, and 8 to 15 cm", same: "no", src: [tunis-manual] }
  - { what: "Hears ASV Mark II", game: "Yes", real: "No", same: "no", src: [cb4051, cb4182] }
  - { what: "Range", game: "{{ row.stats.RadarDetectorRange | divided_by: 1000 | num }} km", real: "32 to 64 km in Allied tests, depending on how high the aircraft flew", same: "yes", src: [oeg-7] }
---
The Tunis had two aerials back to back, the Mücke for 3 cm radar and the Fliege for 10 cm radar. A man turned it by hand.{% src tunis-manual %} It worked well in tests, but was used little. Its aerials could not stay up during a dive, and by then most commanders trusted the snorkel more.{% src oeg-7 %}
