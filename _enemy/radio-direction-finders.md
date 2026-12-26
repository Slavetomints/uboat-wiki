---
title: Radio direction finders
overview: true
names: [Huff-Duff, HF/DF, triangulation, radio]
description: "Radio direction finders in UBOAT: how far they listen, how often they catch a message and when ships get them."
sources: { All: [data, code], When they arrive: [data] }
---
{% assign rules = site.data.rules.data %}
A **radio direction finder** is a set on enemy ships that picks up radio messages and tells where they come from. It is a danger to a U-boat that sends reports from the [radio room](/stations/radio-room/) with enemy ships nearby.

## Range

A direction finder can hear a message from up to {{ rules.finder_km }} km away.

## Chance

While the boat is sending, each group of ships with one in range has a {{ rules.finder_percent }}% chance to notice on Realistic travel, the default, and {{ rules.finder_percent_dynamic }}% on Dynamic. The game checks this again and again until the message is finished, so a shorter message is safer. The skill {{ "radio-usage-practice" | ref: "crew" }} cuts the time it takes to {{ rules.radio_send | times: 100 | round }}%.

Only sending is checked. Listening to the radio does not give the boat away.

## When they arrive

Before the first of these dates, no ship can work out where a message comes from.

{% include issued.html kinds="Radio direction finder" %}
