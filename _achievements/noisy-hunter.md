---
title: "Noisy Hunter"
data_id: "noisy-hunter"
group: "Sinking ships"
pic: "ships/t2"
names: ["tanker explosion"]
---
{% assign n = page.data_id | find_row: "achievements" %}{% assign n = n.needs %}A tanker has to blow up from your attack while an enemy warship that can still fight is within {{ n.within | num }} m of it.

## Good to know

- Tankers sail in convoys, so the escorts do the job.
- A tanker that floods and sinks without exploding doesn't count.
- Tankers in the game: {% assign t = site.data.ships.data | where: "category", "Tanker" %}{% for s in t %}{{ s.id | ref: "ships" }}{% unless forloop.last %}, {% endunless %}{% endfor %}.
