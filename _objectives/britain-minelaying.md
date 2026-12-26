---
title: "Minelaying: British Isles"
data_id: "britain-minelaying"
walk: true
sources: { Lead: [text, data], Walkthrough: [code, data, text], All: [data, code] }
---
{% assign rules = site.data.rules.data %}
## What counts

Each finished minelaying assignment is one stage. The first is easy, the second medium and the third hard.

## Mines

One assignment takes {{ rules.mines }} mines, or {{ rules.mines_ii }} on a Type II.

## Pay for each minefield

{% assign hard = "Easy,Medium,Hard" | split: "," %}<table class="data"><thead><tr><th>Assignment difficulty</th><th class="n">Budget</th><th class="n">XP</th></tr></thead><tbody>{% for p in site.data.walk.data.mine_pay %}<tr><td>{{ hard[forloop.index0] }}</td><td class="n"><span class="cash">{{ p.budget | num }}</span></td><td class="n">{{ p.xp }}</td></tr>{% endfor %}</tbody></table>

This comes on top of the stage rewards.
