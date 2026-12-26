---
facts:
  - { what: "Speed", game: "{{ row.speed_kn }} knots", real: "21 to 22 knots", same: "no", src: [ship-revenge, nhn-class1] }
  - { what: "Crew", game: "{{ row.crew }}", real: "940 in 1917", same: "no", src: [ship-revenge] }
  - { what: "Model", game: "The same numbers as the {{ \"nelson\" | ref: \"ships\" }}", real: "An older and unrelated design", same: "no", src: [nhn-class1] }
---
HMS *Revenge* was finished in March 1916.{% src nhn-class1 %} Ships of her class escorted convoys in the Atlantic in 1940 and 1941.{% src ship-revenge %}
