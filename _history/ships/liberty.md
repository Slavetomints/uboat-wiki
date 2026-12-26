---
facts:
  - { what: "Speed", game: "{{ row.speed_kn }} knots", real: "11 knots", same: "yes", src: [usmm-liberty] }
  - { what: "Crew", game: "{{ row.crew }}", real: "About 44, and 12 to 25 gunners", same: "no", src: [usmm-liberty] }
  - { what: "In service with the United States", game: "{% assign b = row.built | where: 'country', 'USA' | first %}{{ b.date | day }}", real: "The first was launched on 27 September 1941", same: "no", src: [usmm-liberty] }
  - { what: "Navies", game: "{{ row.built | map: 'name' | uniq | join: ', ' }}", real: "The United States and Britain. Canada built the similar Fort and Park ships", same: "partly", src: [ship-park, usmm-liberty] }
---
Liberty ships were simple cargo ships that American yards could build fast to replace the ones U-boats sank. 2,710 were finished, and about 200 were lost in the war.{% src usmm-liberty %}
