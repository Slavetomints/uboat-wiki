---
facts:
  - { what: "Wavelength", game: "{{ row.wavelength_cm | num }} cm", real: "170 cm", same: "yes", src: [wp-asv3] }
  - { what: "Range", game: "{{ row.radar_range | divided_by: 1000 | num }} km", real: "About 16 km against a submarine", same: "no", src: [cb4182] }
---
ASV stood for air to surface vessel. The Mark II was the first British aircraft radar that was made in large numbers, and was not widely available until late 1941.{% src wp-asv3 %} In June 1942 a few Wellingtons with the radar and a strong searchlight, the Leigh Light, began to attack U-boats at night in the Bay of Biscay.{% src oeg-4 %} That autumn U-boats could hear the radar with the {{ "fumb-1-metox" | ref: "upgrades" }}.
