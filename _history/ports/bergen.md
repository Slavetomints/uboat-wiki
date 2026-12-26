---
facts:
  - { what: "Taken by Germany", game: "{{ row.owners[0].date | day }}", real: "9 April 1940. All Norwegian forces gave up on 10 June", same: "no", src: [rw-40-04, rw-40-06] }
  - { what: "Pens", game: "{% assign p = 'build-bergen-submarine-pen' | find_row: 'projects' %}{% if p.opens %}Can be built from {{ p.opens | day }}{% else %}Can be built at any time{% endif %}", real: "Begun in 1941 and never quite finished", same: "no", src: [klikk-bergen, wp-pen] }
  - { what: "Air raids", game: "{% if row.raid > 0 %}{{ row.raid | times: 100 | round }}% chance for each stay by day{% else %}Never{% endif %}", real: "Heavy ones only from October 1944 to January 1945", same: "partly", src: [rw-44-10, rw-45-01] }
---
German troops took Bergen on the first day of the invasion of Norway.{% src rw-40-04 %} The 11th Flotilla was based here from May 1942.{% src wp-fl-11 %} Its bunker, called Bruno, was in the district of Laksevåg.{% src klikk-bergen %}

On 4 October 1944, 140 British aircraft attacked the bunker. It was hit seven times and hardly damaged, but three U-boats were lost.{% src rw-44-10 %} The bombs also killed 193 civilians, 61 of them children in a school.{% src wp-pen %}
