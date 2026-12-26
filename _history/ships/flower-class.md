---
facts:
  - { what: "Speed", game: "{{ row.speed_kn }} knots", real: "16 knots", same: "yes", src: [ship-flower] }
  - { what: "Crew", game: "{{ row.crew }}", real: "85", same: "yes", src: [ship-flower] }
  - { what: "In service with Britain", game: "{% assign b = row.built | where: 'country', 'GB' | first %}{{ b.date | day }}", real: "The spring of 1940", same: "no", src: [ship-flower] }
  - { what: "In service with Canada", game: "{% assign b = row.built | where: 'country', 'CA' | first %}{{ b.date | day }}", real: "22 November 1940", same: "no", src: [ship-flower] }
  - { what: "In service with the United States", game: "{% assign b = row.built | where: 'country', 'USA' | first %}{{ b.date | day }}", real: "February 1942", same: "no", src: [ship-flower] }
  - { what: "Navies", game: "{{ row.built | map: 'name' | uniq | join: ', ' }}", real: "Norway also had some", same: "partly", src: [nhn-flower] }
---
The Flower class was based on a whaling ship, so that small yards could build it. 225 were built to the first design and 69 to a later one.{% src ship-flower %} HMS *Gladiolus* sank U-26 on 1 July 1940.{% src ship-flower %} Flowers took part in sinking 47 German U-boats, often together with other ships. About 33 of them were lost, 22 to submarines.{% src ship-flower %}
