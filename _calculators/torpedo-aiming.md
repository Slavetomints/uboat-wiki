---
title: Torpedo aiming calculator
order: 2
calc: aiming
uses: [torpedoes]
gives: Lead angle, running time and hit angle, with a picture of the shot
names: [lead angle, deflection angle, firing solution, angle on the bow, AOB, TDC]
description: "UBOAT torpedo aiming calculator: put in target speed, range and angle on the bow to get the lead angle, running time, hit angle and a picture of the shot."
sources: { How it is worked out: [code, sums], Good and bad angles: [data, code] }
---
## How it is worked out

- Lead angle = arcsin(target speed × sin(angle on the bow) ÷ torpedo speed)
- Torpedo run = range × sin(angle on the bow) ÷ sin(angle on the bow + lead angle)
- Running time = torpedo run ÷ torpedo speed

The game solves the same triangle. It then adds a small correction for where the tube sits on the boat and for the torpedo's turn after launch, which this page leaves out. The correction matters most on short shots with a big turn.

The angle on the bow is the angle between the target's bow and you. 0° is a ship coming straight at you, 90° shows you its whole side.

## Good and bad angles

<div class="scroll"><table class="data"><thead><tr><th>Torpedo</th><th class="n">Always good up to</th><th class="n">Always bad from</th><th class="n">Arms after</th></tr></thead><tbody>
{% for t in site.data.calc.data.torpedoes %}<tr><td>{{ t.id | ref: "torpedoes" }}</td><td class="n">{{ t.good | num }}°</td><td class="n">{{ t.bad | num }}°</td><td class="n">{{ t.arming | num }} m</td></tr>
{% endfor %}</tbody></table></div>

Angles are measured from a square hit. What a bad angle does is on [Torpedo duds](/how-it-works/torpedo-duds/). The T5 steers itself, so it can hit at another angle than the one shown.
