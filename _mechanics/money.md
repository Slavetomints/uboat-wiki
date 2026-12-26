---
title: Money
names: [budget, economy, prices, recruiting, hire]
description: "Prices, selling and hiring in UBOAT on every economy setting."
sources: { All: [data, code] }
---
{% assign rules = site.data.rules.data %}
**Budget** is the money of <i>UBOAT</i>. It pays for supplies, torpedoes, upgrades, new crew and holidays, and is earned by completing assignments and sinking ships.

## Economy setting

The setting {{ "economic-difficulty" | ref: "settings" }} is chosen at the start of a campaign and changes what everything costs. The other articles of this wiki give the medium price first, with the easy and hard prices next to it.

{% include difficulty.html id="economy" title="Economy" only="Buy Price Multiplier,Sailor Recruitment Base Cost,Officer Recruitment Base Cost" %}

What it costs to hire sailors and officers also depends on the port.

## Selling

Goods are sold for {{ rules.sell_percent }}% of what they cost to buy. The same goes for the old part when an [upgrade](/upgrades/) is changed, and that amount is taken off the price of the new one.

## Paying less

Three things lower prices:

- A {{ "merchant" | ref: "crew" }} takes {{ rules.merchant_percent }}% off goods and upgrades.
- {{ "southern-routes" | ref: "objectives" }} makes imported goods cheaper at each stage.
- Ace, the perk from {{ "battle-of-the-atlantic-i" | ref: "objectives" }}, makes [holidays](/crew/holidays/) cheaper.

## Earning it

Most budget comes from assignments. The amounts are on [Assignments](/assignments/). Every enemy ship that is sunk pays as well, and [Compare ships](/compare/ships/) has the amount for each class. Merchant ships give extra budget, or cost some if they were neutral, as described on [Inspecting ships](/how-it-works/inspecting-ships/). [Projects](/headquarters/) and [campaign objectives](/objectives/) can also give budget.
