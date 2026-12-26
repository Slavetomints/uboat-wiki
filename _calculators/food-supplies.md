---
title: Food supplies calculator
order: 7
calc: food
uses: [boats, food]
gives: How much food to load for your crew and how many slots it takes
names: [food calculator, provisions, supplies calculator]
description: "UBOAT food calculator: how much food a crew eats by days at sea, kinds of food and whether anyone cooks, with the storage slots it takes."
sources: { How it is worked out: [data, code, sums], Food a day: [data, code, sums] }
---
{% assign f = site.data.calc.data.food %}
## How it is worked out

- One person eats {{ f.a_day }} units a day.
- With someone in the galley, use goes up with the square root of the number of kinds in the galley: 4 kinds use twice as much as 1. More kinds raise discipline.
- With nobody in the galley, use climbs to {{ f.no_cook }} times as much and the number of kinds does not matter.
- Food is only used up at sea, and it does not go off by itself.

More on [Food](/supplies/food/). The results have not been checked in the running game yet.

## Food a day

<div class="scroll"><table class="data"><thead><tr><th>Crew</th><th class="n">1 kind</th><th class="n">4 kinds</th><th class="n">9 kinds</th><th class="n">Nobody cooks</th></tr></thead><tbody>
{% assign crews = site.data.calc.data.boats | map: "crew" | uniq | sort %}{% for n in crews %}<tr><td>{{ n }}</td>{% assign d = f.a_day | times: n %}<td class="n">{{ d | round: 1 }}</td><td class="n">{{ d | times: 2 | round: 1 }}</td><td class="n">{{ d | times: 3 | round: 1 }}</td><td class="n">{{ d | times: f.no_cook | round: 1 }}</td></tr>
{% endfor %}</tbody></table></div>
