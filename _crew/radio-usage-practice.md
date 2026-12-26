---
title: "Radio Usage Practice"
data_id: "radio-usage-practice"
sources: {"Lead": ["text", "code"], "All": ["data", "code"]}
---
{% assign rules = site.data.rules.data %}
Receiving runs {{ rules.radio_receive }} times as fast. Sending takes {{ rules.radio_send | times: 100 | round }}% of the time, which gives direction finders fewer chances to catch it.
