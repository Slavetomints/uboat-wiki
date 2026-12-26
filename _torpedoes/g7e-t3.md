---
title: "G7e torpedo (T3)"
model: "T3"
names: ["T3", "G7e"]
description: "G7e (T3) electric torpedo in UBOAT: speed, range, versions, prices, impact angles and early explosions."
---
{% assign rules = site.data.rules.data %}{% assign all = site.data.torpedoes.data | where: "model", page.model %}{% assign t = all[0] %}{% assign fast = t.settings | sort: "speed_kn" | last %}{% assign far = t.settings | sort: "range" | last %}The **G7e (T3)** is a torpedo in *UBOAT*, driven by an electric motor. It runs {{ far.range | num }} m at {{ far.speed_kn }} knots, further than the older electric {{ "g7e-t2" | ref: "torpedoes", "G7e (T2)" }}, and has a single speed. Its versions use the Pi2 pistol, and two of them can run a search pattern.

{% include torpedo-patterns.html %}
