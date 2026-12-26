---
title: "Merchant"
data_id: "merchant"
sources: {"Lead": ["text", "code"], "All": ["data", "code"]}
---
{% assign rules = site.data.rules.data %}
Goods cost {{ rules.merchant_percent }}% less. A second Merchant adds nothing.
