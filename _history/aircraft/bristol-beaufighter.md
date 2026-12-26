---
facts:
  - { what: "Crew", game: "{{ row.crew }}", real: "2", same: "no", src: [how-beau] }
  - { what: "Guns", game: "One twin machine gun", real: "Four 20 mm cannon, and six machine guns in the wings", same: "no", src: [raf1-t] }
  - { what: "Speed", game: "{{ row.speed_kmh | num }} km/h", real: "521 km/h", same: "yes", src: [raf1-t] }
  - { what: "Date", game: "{% assign b = row.built | where: 'country', 'GB' | first %}{{ b.date | day }}", real: "September 1940 as a night fighter, December 1940 in Coastal Command", same: "no", src: [how-beau] }
---
The Beaufighter was a heavy British fighter with two engines. In the war against U-boats it mostly protected others. It fought the German Ju 88s that hunted Allied patrol aircraft over the Bay of Biscay.{% src raf3-2 %}
