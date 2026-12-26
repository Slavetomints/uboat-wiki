---
facts:
  - { what: "Taken by Germany", game: "{{ row.owners[0].date | day }}", real: "23 June 1940", same: "yes", src: [larochelle] }
  - { what: "Pens", game: "{% assign p = 'build-la-rochelle-submarine-pen-1' | find_row: 'projects' %}{% if p.opens %}Can be built from {{ p.opens | day }}{% else %}Can be built at any time{% endif %}", real: "Built from the spring of 1941 to October. U-82 was the first boat in, on 19 November", same: "partly", src: [larochelle, frwp-larochelle] }
  - { what: "End of German rule", game: "None in the game", real: "8 May 1945", same: "yes", src: [larochelle] }
  - { what: "Air raids", game: "{% if row.raid > 0 %}{{ row.raid | times: 100 | round }}% chance for each stay by day{% else %}Never{% endif %}", real: "The fewest bombs of the five French bases, 1,926 tonnes", same: "no", src: [wp-pen] }
---
The U-boats used La Pallice, the deep-water port west of the town. The 3rd Flotilla came in the autumn of 1941.{% src wp-fl-3 frwp-larochelle %} The bunker was built from the spring of 1941, and a covered lock was finished in March 1944.{% src larochelle wp-pen %} The town was made a fortress in August 1944 and held out until 8 May 1945.{% src larochelle %}
