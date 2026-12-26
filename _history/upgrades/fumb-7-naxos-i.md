---
facts:
  - { what: "Date", game: "{% assign p = row.project | find_row: 'projects' %}Research date {{ p.date | day }}", real: "Fitted from October 1943", same: "partly", src: [oeg-6] }
  - { what: "What it hears", game: "{{ row.stats.RadarDetectorWavelength | num }} cm and longer", real: "8 to 12 cm only", same: "no", src: [cb4051, oeg-14] }
  - { what: "Hears ASV Mark II", game: "Yes", real: "No. Boats needed a second receiver for it", same: "no", src: [cb4051, cb4182] }
  - { what: "Range", game: "{{ row.stats.RadarDetectorRange | divided_by: 1000 | num }} km", real: "8 km for the early type, 16 km for the later one", same: "no", src: [cb4182] }
---
The Naxos was the first German receiver at sea that could hear 10 cm radar. The German air force had found such a set in a bomber shot down near Rotterdam early in 1943, but the navy only drew its conclusions in September.{% src oeg-14 %}

The first aerial was a stick that a man carried up to the bridge and had to take down again before every dive.{% src srh025 %} The Naxos did not replace the older receivers. In 1945 boats carried one set for waves of 120 to 180 cm and another for 8 to 12 cm.{% src cb4182 %}
