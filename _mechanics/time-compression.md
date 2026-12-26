---
title: Time compression
names: [fast forward, time skip, speed up time, x48, x1800, x15000]
description: "Time compression in UBOAT: every speed, where each one works and what slows the clock down by itself."
sources: { Lead: [text, data], Speeds: [data, code, text], What limits it: [data, code] }
---
{% assign w = site.data.crew_care.data %}
**Time compression** makes the clock of the game run faster. It passes the long hours between encounters. The game limits it by itself when something dangerous is near.

## Speeds

<table class="data"><thead><tr><th class="n">Speed</th><th class="n">One hour takes</th><th>Where</th></tr></thead><tbody>
{% for s in w.speeds %}<tr><td class="n">×{{ s | num }}</td><td class="n">{% assign sec = 3600.0 | divided_by: s %}{% if sec >= 60 %}{{ sec | divided_by: 60 | round: 1 | num }} minutes{% else %}{{ sec | round: 1 | num }} seconds{% endif %}</td><td>{% if s > 1000 %}On the map, with Realistic travel{% else %}Everywhere{% endif %}</td></tr>
{% endfor %}</tbody></table>

Normal speed is real time. The two fastest speeds only exist on Realistic, the default {{ "travel-system" | ref: "settings", "travel system" }}, and only on the map.

## What limits it

<table class="data"><thead><tr><th>Situation</th><th>Fastest speed left</th></tr></thead><tbody>
<tr><td>A coast or a group of ships nearby is still being loaded</td><td>Normal</td></tr>
<tr><td>The boat is close to land, in shallow water or at an encounter</td><td>×{{ w.speeds[2] }}</td></tr>
<tr><td>The crew is on alert and discipline is falling</td><td>×{{ w.speeds[1] }}</td></tr>
<tr><td>Something is so close to the hull that the boat could hit it</td><td>×{{ w.speeds[1] }}</td></tr>
<tr><td>Torpedoes are being launched</td><td>×{{ w.speeds[0] }}</td></tr>
<tr><td>An aircraft attacks from less than 750 m away</td><td>×{{ w.speeds[0] }}</td></tr>
<tr><td>A torpedo explodes</td><td>Normal, for 6 seconds</td></tr>
<tr><td>A brawl, a misdeed or another event with the crew</td><td>Normal, until it is over</td></tr></tbody></table>

Time compression is also switched off when a crew member starts to bleed.
