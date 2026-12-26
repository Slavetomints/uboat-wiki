---
title: Realism calculator
order: 16
calc: realism
pinned: true
uses: [realism]
gives: Your realism percentage, and whether it is enough for Ace of the Depths
names: [difficulty calculator, realism, ace of the depths, hardcore, settings, "90%"]
description: "UBOAT realism calculator: what every setting adds to the realism percentage, and how to stay at 90% for Ace of the Depths."
sources: { What each setting is worth: [data, code, text], Ace of the Depths: [data, code, text] }
---
{% assign r = site.data.calc.data.realism %}{% assign most = 0 %}{% for s in r.settings %}{% assign top = 0 %}{% for o in s.options %}{% if o.points > top %}{% assign top = o.points %}{% endif %}{% endfor %}{% assign most = most | plus: top %}{% endfor %}
## What each setting is worth

Realism is the points of every setting added up, divided by {{ r.full }}, and never more than 100%. All settings at their hardest give {{ most }} points, so {{ most | minus: r.full }} of them are spare.

<div class="scroll"><table class="data"><thead><tr><th>Setting</th><th>Points</th><th>What it does</th></tr></thead><tbody>
{% for s in r.settings %}<tr><td>{{ s.name }}</td><td>{% for o in s.options %}{% if o.points > 0 %}{{ o.name }} {{ o.points }}<br>{% endif %}{% endfor %}</td><td>{{ s.about | escape }}</td></tr>
{% endfor %}</tbody></table></div>

These settings change nothing in the score: units, save mode, manual item delivery, mission completion, mission types, headquarters, size of convoys, port menu, simulation distance and realism of received messages.

## Ace of the Depths

{{ "ace-of-the-depths" | ref: "achievements" }} is for finishing a campaign on {{ r.need }}% or more. While you are at {{ r.need }}% the game locks the settings. Unlocking them gives up the achievement for that campaign, and so does opening the settings during a campaign that is under {{ r.need }}%.

What the enemy, economy and damage levels change in numbers is on [Difficulty settings](/how-it-works/difficulty/).
