---
title: Officer builder
order: 11
calc: officers
uses: [officers]
gives: Skill points, health and what your officers' skills add up to
names: [skill calculator, build planner, skill tree, crew builder, officers, perks]
description: "UBOAT officer builder: pick skills for up to seven officers, see the points they need and what the bonuses add up to."
sources: { Points: [data, code], How bonuses add up: [data, code], Not included: [code] }
---
{% assign f = site.data.calc.data.officers %}{% assign n = f.n %}
## Points

- Skill points are the level minus 1.
- Advanced skills open at level {{ f.advanced }}.
- Personal skills cost nothing. Each officer gets one at random, and every chance is on its [skill page](/crew/). The skipper never gets {{ "connections" | ref: "crew" }} or {{ "specialist" | ref: "crew" }}.
- You start with room for 5 officers. {{ "raise-officer-limit-to-5" | ref: "reputation" }} and {{ "raise-officer-limit-to-6" | ref: "reputation" }} add the rest.

## How bonuses add up

- {{ "focus" | ref: "crew" }} and {{ "bullseye" | ref: "perks" }} are added together: {{ n.focus_aim_percent }}% and {{ n.bullseye.aim }}% make {{ n.focus_aim_percent | plus: n.bullseye.aim }}%.
- Everything else is multiplied. {{ "handyman" | ref: "crew" }} at ×{{ n.handyman_speed }} and {{ "a-matter-of-survival" | ref: "perks" }} at ×1.{{ n.survival.repair }} make ×{{ n.survival.repair | plus: 100 | times: n.handyman_speed | divided_by: 100.0 | round: 2 }}.
- A skill works for the officer who does the job, so two officers with the same skill don't add up.
- One officer works at the command station at a time. The rows marked with it only count for that officer.

## Not included

- Energy, wounds, stress and discipline, which slow officers down.
- [Sailor specialities](/crew/sailors/).

The XP for each level is on [Experience and levels](/how-it-works/experience/).
