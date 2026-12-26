---
facts:
  - { what: "Date", game: "{% assign p = row.project | find_row: 'projects' %}Research date {{ p.date | day }}", real: "August 1942, after trials on U-107 and U-69", same: "no", src: [bdu-1942-08] }
  - { what: "Range", game: "{{ row.stats.RadarDetectorRange | divided_by: 1000 | num }} km", real: "10 to 16 km", same: "no", src: [srh025, cb4051] }
  - { what: "What it hears", game: "Waves of {{ row.stats.RadarDetectorWavelength | num }} cm and longer, so {{ \"asv-mark-ii\" | ref: \"enemy\" }} only", real: "130 to 260 cm, so ASV Mark II only", same: "yes", src: [cb4051] }
---
In 1942 British aircraft began to find U-boats at night with radar and attack them under a searchlight. The Germans had captured one of the radar sets and learned its wavelength. In August 1942 two boats tried the Metox receiver, dived at every signal and were not attacked, and Karl Dönitz asked for it on all boats.{% src bdu-1942-08 srh025 %}

In 1943 the Allies changed to radar on 10 cm, which the Metox could not hear. Losses rose, and the Germans looked for the reason in the wrong place. Their own trials in July 1943 showed that the Metox gave off radiation that an aircraft could pick up.{% src bdu-1943-07 %} Then a captured British airman claimed that aircraft no longer used radar and simply followed that radiation. The war diary notes that he might be lying, but the command banned the Metox on 13 August 1943.{% src bdu-1943-08a %} In fact the Allies had looked at the idea and dropped it.{% src srh025 %} An American report later called the German fear of radiation almost pathological.{% src oeg-14 %}
