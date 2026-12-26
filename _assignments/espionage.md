---
title: "Espionage"
data_id: "espionage"
order: 4
names: ["mission"]
---
{% assign a = page.data_id | find_row: "assignments" %}Carry a spy to an enemy or neutral coast and put them ashore without being seen.

## Places

<div class="scroll"><table class="data"><thead><tr><th>Country</th><th>Where</th></tr></thead><tbody>
{% for p in a.places %}<tr><td>{{ p.country }}</td><td>{% for s in p.spots %}{{ s | slice: 0 | upcase }}{{ s | slice: 1, 60 }}{% unless forloop.last %}, {% endunless %}{% endfor %}</td></tr>
{% endfor %}</tbody></table></div>

## Achievement

The first one gives {{ "espionage" | ref: "achievements" }}.
