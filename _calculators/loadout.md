---
title: Loadout calculator
order: 13
calc: loadout
uses: [loadout]
gives: What upgrades and torpedoes cost, how long the port needs and which projects come first
names: [loadout builder, upgrade cost, shopping list, torpedo cost, refit]
description: "UBOAT loadout calculator: the price of upgrades and torpedoes for every U-boat, what the old part gives back, and the time in port."
sources: { Price: [data, code], Time in port: [data, code], Weight: [data] }
---
{% assign rules = site.data.rules.data %}
## Price

- A new upgrade costs its price minus what the old one sells for. That is {{ rules.sell_percent }}% of the old one's price.
- {{ "merchant" | ref: "crew" }} takes {{ rules.merchant_percent }}% off what you buy. It does not change what the old part gives back.
- Prices follow the economy setting, as on [Money](/how-it-works/money/).

## Time in port

- Fitting takes {{ rules.install_seconds }} seconds for each point of the price on the Easy economy setting, whatever setting you play on. Anything under {{ rules.install_from | num }} counts as {{ rules.install_from | num }}.
- Upgrades are fitted one after another.
- Each torpedo takes {{ rules.load_hours }} hours to load. That is with the travel system on Realistic, its default.
- Fitting and loading run at the same time, so the longer one decides when you can leave.

## Weight

Only torpedoes have a real weight in the game's files.
