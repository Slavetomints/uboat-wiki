---
facts:
  - { what: "Date", game: "{% assign p = row.project | find_row: 'projects' %}Research date {{ p.date | day }}", real: "First used in the Atlantic in January 1944", same: "no", src: [srh025] }
  - { what: "Seen by radar", game: "Only by radar with a wavelength of {{ site.data.rules.data.mast_cm }} cm or less", real: "10 cm radar on ships could find it at 1.8 to 2.7 km in a calm sea", same: "no", src: [cb4182] }
---
The snorkel was a mast that let a U-boat run its diesels and charge its batteries just below the surface. It came into use in the Atlantic in January 1944,{% src srh025 %} when aircraft with radar had made it very dangerous to stay on the surface.

A description from March 1944 allowed a Type VIIC about 6 knots with it, and only at night, because the exhaust smoke could be seen by day.{% src bdu-1944-03 %} The boat was nearly deaf while the diesels ran, so it had to stop them and listen about every twenty minutes.{% src srh025 %} American analysts found that aircraft radar lost almost all of its use at night against boats with snorkels.{% src oeg-14 %} The price was that the boats became very slow and sank few ships.{% src oeg-7 %}
