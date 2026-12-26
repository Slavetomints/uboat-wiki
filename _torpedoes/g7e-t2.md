---
title: "G7e torpedo (T2)"
model: "T2"
names: ["T2", "G7e", "electric torpedo"]
description: "G7e (T2) electric torpedo in UBOAT: speed, range, versions, impact angles and early explosions."
---
{% assign rules = site.data.rules.data %}{% assign all = site.data.torpedoes.data | where: "model", page.model %}{% assign t = all[0] %}{% assign fast = t.settings | sort: "speed_kn" | last %}{% assign far = t.settings | sort: "range" | last %}The **G7e (T2)** is a torpedo in *UBOAT*, driven by an electric motor. It runs {{ far.range | num }} m at {{ far.speed_kn }} knots. Unlike the {{ "g7a-t1" | ref: "torpedoes", "G7a (T1)" }} it has a single speed, so all three speed settings on the launcher do the same. There are {{ all.size }} versions, which differ in their pistol.
