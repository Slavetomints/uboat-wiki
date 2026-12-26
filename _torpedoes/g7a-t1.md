---
title: G7a torpedo (T1)
model: T1
names: [T1, G7a, steam torpedo]
description: "G7a (T1) torpedo in UBOAT: three speed settings, five versions, prices, impact angles and early explosions."
---
{% assign rules = site.data.rules.data %}{% assign all = site.data.torpedoes.data | where: "model", page.model %}{% assign t = all[0] %}{% assign fast = t.settings | sort: "speed_kn" | last %}{% assign far = t.settings | sort: "range" | last %}The **G7a (T1)** is a torpedo in *UBOAT*, driven by steam. It is the only torpedo in the game with a choice of speeds: it runs {{ fast.range | num }} m at {{ fast.speed_kn }} knots, and up to {{ far.range | num }} m at its lowest speed of {{ far.speed_kn }} knots. There are {{ all.size }} versions, which differ in their pistol and in whether they can run a search pattern.

{% include torpedo-patterns.html %}
