---
facts:
  - { what: "Date", game: "{% assign p = row.project | find_row: 'projects' %}Research date {{ p.date | day }}", real: "1942", same: "no", src: [wp-metox] }
  - { what: "Range", game: "{{ row.stats.RadarDetectorRange | divided_by: 1000 | num }} km", real: "10 to 16 km", same: "no", src: [srh025] }
  - { what: "What it hears", game: "Waves of {{ row.stats.RadarDetectorWavelength | num }} cm and longer, so {{ \"asv-mark-ii\" | ref: \"enemy\" }} only", real: "The 1.5 m of ASV Mark II, but not 10 cm", same: "yes", src: [wp-metox] }
---
In 1942 British aircraft began to find U-boats at night with radar and attack them under a searchlight. The Metox, made by a small French company in Paris, was the German answer. It warned the boat of the radar, so that it could dive in time.{% src wp-metox %}

In 1943 the Allies changed to radar on 10 cm, which the Metox could not hear.{% src wp-metox %} The Germans came to believe that aircraft were following the radiation of the Metox itself. In fact the Allies had looked at that idea and dropped it.{% src srh025 %} An American report later called the German fear of radiation almost pathological.{% src oeg-14 %}
