---
title: "Merchant"
data_id: "merchant"
sources: {"Lead": ["text", "code"], "All": ["data", "code"]}
---
{% assign rules = site.data.rules.data %}{% assign fx = site.data.station_rules.data %}
The skill lowers prices in port and helps with the inspection of ships.

## Prices

Goods and upgrades cost {{ rules.merchant_percent }}% less while an officer with this skill is in the crew. A second officer with the skill adds nothing. Other ways to save are on [Money](/how-it-works/money/).

## Inspecting ships

In the boarding team of a neutral freighter, the officer can tell the captain that the cargo in the papers is not one that is normally shipped to the port they name. This choice is not offered without the skill. In this build the captain never gives in to it. The whole visit is described on [Inspecting ships](/how-it-works/inspecting-ships/).
