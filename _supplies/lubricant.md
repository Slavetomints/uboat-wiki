---
title: "Lubricant"
data_id: "lubricant"
sources: { Use: [data, code], When engines start to smoke: [code] }
---
{% assign rules = site.data.rules.data %}
## Use

It only matters once the diesel engines have started to smoke. One unit then lasts {{ rules.lubricant_minutes | num }} minutes of running. Without it the smoke is {{ rules.smoke_dry_times }} times as easy to see.

## When engines start to smoke

The two fastest gears strain the diesels. The longer you use them, the more likely the engines are to start smoking. It builds up over hours and goes down again in the slower gears. Docking clears it.
