---
title: "Battleship Hunter"
data_id: "battleship-hunter"
group: "Sinking ships"
pic: "ships/nelson"
names: ["battleship"]
---
The battleship has to sail with a convoy or with a group of warships. {{ "royal-oak" | ref: "ships" }}, which lies at anchor in Scapa Flow, does not count.

## Battleships

These battleships sail in convoys and warship groups.

{% assign t = site.data.ships.data | where: "category", "Battleship" | where: "in_traffic", true %}<ul>{% for s in t %}{% if s.id != "royal-oak" %}<li>{{ s.id | ref: "ships" }}</li>{% endif %}{% endfor %}</ul>
