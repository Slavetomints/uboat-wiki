---
facts:
  - { what: "Taken by Germany", game: "{{ row.owners[0].date | day }}", real: "About 18 June 1940", same: "partly", src: [rw-40-06] }
  - { what: "Back to France", game: "{{ row.owners[1].date | day }}", real: "The garrison gave up on 18 and 19 September 1944. The last group nearby followed on 20 September", same: "yes", src: [army-brest] }
  - { what: "Pens", game: "{% assign p = 'build-brest-submarine-pen-1' | find_row: 'projects' %}{% if p.opens %}Can be built from {{ p.opens | day }}{% else %}Can be built at any time{% endif %}", real: "Begun in 1941. The first part opened on 13 September 1941, the whole on 13 May 1942", same: "partly", src: [frwp-brest] }
  - { what: "Air raids", game: "{% if row.raid > 0 %}{{ row.raid | times: 100 | round }}% chance for each stay by day{% else %}Never{% endif %}", real: "82 attacks with 9,462 tonnes of bombs, the most of any French base", same: "yes", src: [frwp-brest, wp-pen] }
---
Brest was the base of the 1st and the 9th Flotilla from 1941.{% src frwp-brest wp-fl-9 %} The Royal Air Force bombed it often in 1941, but mostly because the warships *Scharnhorst*, *Gneisenau* and *Prinz Eugen* were there.{% src rw-41-03 rw-41-04 %} In August 1944 bombs of five tonnes went through the roof of the U-boat bunker, and the boats inside were still not harmed. U-256 was the last boat to leave, on 4 September 1944.{% src frwp-brest %} American troops took the city after a long siege, and much of it was destroyed.{% src army-brest %}
