---
title: Money
names: [budget, economy, prices, recruiting, hire]
description: "Prices, selling and hiring in UBOAT on every economy setting."
sources: { All: [data, code] }
---
{% assign rules = site.data.rules.data %}
## Economy setting

{% include difficulty.html id="economy" title="Economy" only="Buy Price Multiplier,Sailor Recruitment Base Cost,Officer Recruitment Base Cost" %}

What hiring costs also depends on the port.

## Selling

Goods sell for {{ rules.sell_percent }}% of what they cost. So does the old part when you change an [upgrade](/upgrades/), and it comes off the price of the new one.

## Paying less

- A {{ "merchant" | ref: "crew" }} takes {{ rules.merchant_percent }}% off goods and upgrades.
- {{ "southern-routes" | ref: "objectives" }} makes imported goods cheaper at each stage.
- Ace, the perk from {{ "battle-of-the-atlantic-i" | ref: "objectives" }}, makes [holidays](/crew/holidays/) cheaper.

## Earning it

What assignments pay is on [Assignments](/assignments/). What each ship pays when it sinks is on [Compare ships](/compare/ships/).
