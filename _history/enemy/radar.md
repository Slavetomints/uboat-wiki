---
facts:
  - { what: "Periscope and snorkel", game: "Only radar with a wavelength of {{ site.data.rules.data.mast_cm }} cm or less can see them", real: "10 cm radar on ships saw a periscope at about 1,190 m and a snorkel at 1.8 to 2.7 km in a calm sea", same: "no", src: [brown, cb4182] }
  - { what: "Detectors", game: "Each new detector also hears all longer waves", real: "{{ \"fumb-7-naxos-i\" | ref: \"upgrades\" }} and {{ \"fumb-26-tunis\" | ref: \"upgrades\" }} could not hear the old radar on 1.7 m. Boats carried two receivers", same: "no", src: [cb4051, cb4182] }
---
Radar on aircraft and escorts was one of the main reasons why the U-boats lost the Battle of the Atlantic. The first sets worked on more than a metre. They could be heard with the {{ "fumb-1-metox" | ref: "upgrades" }} from August 1942.{% src bdu-1942-08 %} From early 1943 aircraft had sets on 10 cm, which no German receiver of the time could hear.{% src oeg-5 cb4051 %} In June and July 1943 every U-boat that crossed the Bay of Biscay was seen by an aircraft once on average.{% src oeg-5 %}
