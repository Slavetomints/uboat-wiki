---
title: "Espionage"
data_id: "espionage"
order: 4
names: ["mission"]
---
{% assign g = site.data.walk.data.asg %}{% assign a = page.data_id | find_row: "assignments" %}{% assign rules = site.data.rules.data %}
**Espionage** is an assignment in <i>UBOAT</i> in which the boat carries a spy to a foreign coast and puts them ashore without being seen. The first one that is completed gives the achievement {{ "espionage" | ref: "achievements" }}.

## Course

The spy can be sent ashore once the boat is within {{ g.spy_land_km }} km of the landing spot. At the moment the boat gets that close, warships are placed near the spot. There are two groups of them on a hard assignment and one on the others.

After the landing the boat has to get more than {{ g.spy_away_km }} km away and send a report by radio. Headquarters answers with new orders, which can include another job on the way home.

## Failure

The assignment fails if the boat is detected within {{ g.spy_seen_km }} km of the spot before the spy is ashore. It also fails if the country turns hostile in the meantime.

## Places

The landing spot is picked from this list.

<div class="scroll"><table class="data"><thead><tr><th>Country</th><th>Where</th></tr></thead><tbody>
{% for p in a.places %}<tr><td>{{ p.country }}</td><td>{% for s in p.spots %}{{ s | slice: 0 | upcase }}{{ s | slice: 1, 60 }}{% unless forloop.last %}, {% endunless %}{% endfor %}</td></tr>
{% endfor %}</tbody></table></div>
