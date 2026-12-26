---
title: "Battleship Hunter"
data_id: "battleship-hunter"
group: "Sinking ships"
pic: "ships/nelson"
names: ["battleship"]
---
The battleship has to sail with a convoy or a warship group. {{ "royal-oak" | ref: "ships" }} at Scapa Flow doesn't count.

## Battleships

{% assign t = site.data.ships.data | where: "category", "Battleship" | where: "in_traffic", true %}<ul>{% for s in t %}{% if s.id != "royal-oak" %}<li>{{ s.id | ref: "ships" }}</li>{% endif %}{% endfor %}</ul>
