---
facts:
  - { what: "Date", game: "{% assign p = row.project | find_row: 'projects' %}Research date {{ p.date | day }}", real: "Ordered in the autumn of 1944", same: "no", src: [oeg-14] }
  - { what: "Effect", game: "Radar detectability of {{ row.stats.RadarDetectability | times: 100 | round }}%", real: "Radar range cut to 15% with the better of two coatings, or to about a third", same: "partly", src: [oeg-14, oeg-7] }
---
German work on materials that absorb radar waves began in June 1943. In the autumn of 1944 the coating was ordered for snorkels, and 100 to 150 boats had it by the end of March 1945. One kind was made of several thin layers. The other was a rubber mat with iron powder and worked less well.{% src oeg-14 %}
