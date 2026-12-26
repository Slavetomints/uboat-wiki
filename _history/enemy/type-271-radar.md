---
facts:
  - { what: "Wavelength", game: "{{ row.wavelength_cm | num }} cm", real: "10 cm", same: "yes", src: [brown] }
  - { what: "Range", game: "{{ row.radar_range | num }} m", real: "4,570 m for a boat on the surface", same: "yes", src: [brown] }
  - { what: "In use by Britain", game: "{% assign i = row.issued | where: 'country', 'Great Britain' | first %}{{ i.date | day }}", real: "March 1941. 50 ships had it by the end of that year", same: "no", src: [brown] }
  - { what: "Sees a periscope", game: "No", real: "At about 1,190 m", same: "no", src: [brown] }
  - { what: "Sees a snorkel", game: "No", real: "At 1.8 to 2.7 km in a calm sea", same: "no", src: [cb4182] }
---
Type 271 was the first radar for ships that worked on 10 cm. The corvette HMS *Orchis* had it in March 1941.{% src brown %} The older sets used waves of more than a metre and found it hard to see something as low as a submarine.{% src oeg-2 %} From 1942 it made night attacks on the surface dangerous for U-boats.{% src oeg-4 %} It was just as useful for keeping the ships of a convoy in their places.{% src brown %}
