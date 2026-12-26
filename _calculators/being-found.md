---
title: Being found calculator
order: 5
calc: detection
uses: [boats, spot, fuel, energy]
gives: How far away ships, aircraft, hydrophones and sonar notice you
names: [detection calculator, detection range, stealth calculator, visibility, noise]
description: "UBOAT detection calculator: how far away lookouts, aircraft, hydrophones and sonar notice your U-boat by depth, speed, weather and time of day."
sources: { How it is worked out: [data, code, sums], What makes noise: [data, code] }
---
{% assign d = site.data.calc.data.spot %}
## How it is worked out

- Reach = range of the lookout or device × enemies setting × how visible or loud you are
- Chance in one check = f × (0.45 × f² + 0.55 × f), where f = 1 − distance ÷ reach
- Ships check every 5 seconds and aircraft every 3. The chance in a minute puts those checks together.

Light, cloud, rain and fog shorten what lookouts see. Rough sea hides sound. On the surface your engine noise counts for a quarter. Ships that are not alarmed see less far at night and are less likely to pick you up by sound or sonar.

The numbers are for a ship with its hydrophone or sonar pointed at you and a clear view of your side. Radar, the radio direction finder, the [sound layer](/how-it-works/being-found/#hiding-under-water), shallow water and noise from other ships nearby are left out. Deeper than periscope depth, the tower is treated as if it were level with the deck, so the lookout distance is a little too long. The results have not been checked in the running game yet.

## What makes noise

<div class="scroll"><table class="data"><thead><tr><th>Noise</th><th class="n">Type II boats</th><th class="n">Type VII boats</th></tr></thead><tbody>
{% assign a = site.data.calc.data.boats[0] %}{% assign b = site.data.calc.data.boats[3] %}<tr><td>Diesels, gear 5</td><td class="n">{{ a.diesel_noise }}</td><td class="n">{{ b.diesel_noise }}</td></tr>
{% for g in site.data.calc.data.energy.gears %}<tr><td>Electric motors, gear {{ forloop.index }}</td><td class="n">{{ a.motor_noise | times: g.power | round: 3 }}</td><td class="n">{{ b.motor_noise | times: g.power | round: 3 }}</td></tr>
{% endfor %}<tr><td>Music</td><td class="n">{{ d.music }}</td><td class="n">{{ d.music }}</td></tr><tr><td>Ventilation</td><td class="n">{{ d.ventilation }}</td><td class="n">{{ d.ventilation }}</td></tr><tr><td>Crew</td><td class="n">{{ d.crew }}</td><td class="n">{{ d.crew }}</td></tr><tr><td>Crew on silent run</td><td class="n">{{ d.crew | times: d.crew_silent | round: 3 }}</td><td class="n">{{ d.crew | times: d.crew_silent | round: 3 }}</td></tr><tr><td>Loading or warming torpedoes</td><td class="n">{{ d.loading }}</td><td class="n">{{ d.loading }}</td></tr></tbody></table></div>

More about hiding is on [Being found](/how-it-works/being-found/).
