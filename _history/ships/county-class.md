---
facts:
  - { what: "Speed", game: "{{ row.speed_kn }} knots", real: "31.5 to 32.25 knots", same: "yes", src: [ship-county] }
  - { what: "Crew", game: "{{ row.crew }}", real: "685 to 710, and more in the war", same: "no", src: [ship-county] }
  - { what: "Navies", game: "{{ row.built | map: 'name' | uniq | join: ', ' }}", real: "Britain with 11 and Australia with 2", same: "partly", src: [ship-county] }
---
The Counties were 13 heavy cruisers with eight 8-inch guns. Three were lost. *Norfolk*, *Suffolk* and *Dorsetshire* took part in the hunt for the *Bismarck*.{% src ship-county %}
