---
title: "Lubricant"
data_id: "lubricant"
sources: { Use: [data, code], When engines start to smoke: [code] }
---
{% assign rules = site.data.rules.data %}
## Use

The [diesel engines](/stations/diesel-engines/) use lubricant from their own shelf. It only matters once they have started to smoke. One unit then lasts {{ rules.lubricant_minutes | num }} minutes of running. The engines still smoke with it, but without it the smoke is {{ rules.smoke_dry_times }} times as easy to see.

## When engines start to smoke

The two fastest gears strain the engines, and the longer they are used, the more likely the engines are to start smoking. The strain builds up over hours and goes down again in the slower gears. Docking clears it completely.
