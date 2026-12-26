---
title: "Escort duty"
data_id: "escort-duty"
order: 3
names: ["mission"]
---
{% assign g = site.data.walk.data.asg %}Protect a convoy of troopships until it is close to its port. The convoy leaves right after you accept, so have the boat ready first.

## How it goes

- Headquarters always knows where the convoy is, so you can follow it on the map without staying in sight.
- Groups of warships are sent after the convoy, and they know where it is.
- After {{ g.escort_quiet_min }} minutes next to the convoy with no enemies around, headquarters may ask you to keep your distance.
- It is done when the convoy gets within {{ g.escort_done_km }} km of its port and is not under attack.
- It fails when the last troopship is lost.

## Enemy groups

<table class="data"><thead><tr><th>Assignment difficulty</th><th class="n">First one after</th><th class="n">Then every</th></tr></thead><tbody>{% assign hard = "Easy,Medium,Hard" | split: "," %}{% for h in hard %}{% assign i = forloop.index0 %}<tr><td>{{ h }}</td><td class="n">{{ g.escort_first[i] | join: " to " }} hours</td><td class="n">{{ g.escort_next[i] | join: " to " }} hours</td></tr>{% endfor %}</tbody></table>
