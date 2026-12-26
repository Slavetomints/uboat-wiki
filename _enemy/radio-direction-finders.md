---
title: Radio direction finders
overview: true
names: [Huff-Duff, HF/DF, triangulation, radio]
description: "Radio direction finders in UBOAT: how far they listen, how often they catch a message and when ships get them."
sources: { All: [data, code], When they arrive: [data] }
---
{% assign rules = site.data.rules.data %}
## Range

They hear a message you send from up to {{ rules.finder_km }} km away.

## Chance

While you are sending, each group of ships with one in range has a {{ rules.finder_percent }}% chance to notice on Realistic travel, the default, and {{ rules.finder_percent_dynamic }}% on Dynamic. It is checked again and again until you stop. Shorter sending is safer, and {{ "radio-usage-practice" | ref: "crew" }} cuts the time to {{ rules.radio_send | times: 100 | round }}%.

Only sending counts. Listening is safe.

## When they arrive

{% include issued.html kinds="Radio direction finder" %}
