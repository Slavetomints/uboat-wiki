---
title: "Espionage"
data_id: "espionage"
order: 4
names: ["mission"]
---
{% assign g = site.data.walk.data.asg %}{% assign a = page.data_id | find_row: "assignments" %}Carry a spy to an enemy or neutral coast and put them ashore without being seen.

## Places

<div class="scroll"><table class="data"><thead><tr><th>Country</th><th>Where</th></tr></thead><tbody>
{% for p in a.places %}<tr><td>{{ p.country }}</td><td>{% for s in p.spots %}{{ s | slice: 0 | upcase }}{{ s | slice: 1, 60 }}{% unless forloop.last %}, {% endunless %}{% endfor %}</td></tr>
{% endfor %}</tbody></table></div>

## Achievement

The first one gives {{ "espionage" | ref: "achievements" }}.

## How it goes

- You can send the spy ashore once you are within {{ g.spy_land_km }} km of the landing spot. Warships are placed near it at the same moment, two groups on hard and one otherwise.
- The mission fails if you are detected within {{ g.spy_seen_km }} km of the spot before the spy is ashore. It also fails if the country turns hostile to you.
- Once the spy is ashore, get more than {{ g.spy_away_km }} km away and send the report by radio.
- Then wait for orders over the radio. You may get another job on the way home.
