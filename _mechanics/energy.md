---
title: Energy and rest
names: [fatigue, tired, sleep, rest, exhaustion, overworked]
description: "Crew energy in UBOAT: how long officers can work, how long they sleep, what tiredness does and what happens to an officer who never rests."
sources: { Lead: [text, data], Using and gaining energy: [data, code, sums], Tiredness: [data, code], Overwork: [data, code] }
---
{% assign w = site.data.crew_care.data %}{% assign rules = site.data.rules.data %}
**Energy** shows how rested a crew member is. It falls during work and rises during sleep. Tired people work more slowly, and an officer who gets no rest at all collapses in the end.

## Using and gaining energy

<table class="data"><thead><tr><th>Activity</th><th class="n">Time</th></tr></thead><tbody>
<tr><td>Work, from full to empty</td><td class="n">{{ w.awake }} hours</td></tr>
<tr><td>Work during an alarm, from full to empty</td><td class="n">{{ w.awake | times: 1.0 | divided_by: rules.alarm_energy | round: 1 }} hours</td></tr>
<tr><td>Greasing and mounting torpedoes, from full to empty</td><td class="n">{{ w.awake | divided_by: w.load[0] }} hours</td></tr>
<tr><td>Pushing torpedoes into the tubes, from full to empty</td><td class="n">{{ w.awake | divided_by: w.load[1] | round: 1 }} hours</td></tr>
<tr><td>Sleep, from empty to full</td><td class="n">{{ w.asleep }} hours</td></tr></tbody></table>

All stations take the same energy, and so do meals and card games. The times are for Realistic, the default {{ "travel-system" | ref: "settings", "travel system" }}. On Dynamic, energy changes much faster by the clock.

{{ "coffee" | ref: "supplies" }} gives {{ rules.coffee_energy_percent }}% energy at once. A celebration with {{ "champagne" | ref: "supplies" }} costs every officer {{ rules.champagne_energy }}%.

## Tiredness

- Below {{ w.tired }}% energy, work goes {{ w.slow }}% slower.
- At zero, it goes {{ w.spent }}% slower. The officer stops working and goes to bed, unless there is an alarm or an emergency.
- An officer sent to bed by exhaustion sleeps until fully rested. An alarm wakes them once they are above {{ w.tired }}%.

## Overwork

An officer who stays at zero energy collapses after {{ w.collapse[0] }} to {{ w.collapse[1] }} hours. The game picks the time at random. The officer is then as badly off as someone who has been [wounded](/how-it-works/wounds/) and needs first aid.
