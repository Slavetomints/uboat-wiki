---
title: "Radio Usage Practice"
data_id: "radio-usage-practice"
sources: {"Lead": ["text", "code"], "All": ["data", "code"]}
---
{% assign rules = site.data.rules.data %}{% assign fx = site.data.station_rules.data %}
The skill works in the [radio room](/stations/radio-room/). The officer receives messages {{ rules.radio_receive }} times as fast. Sending a message takes {{ rules.radio_send | times: 100 | round }}% of the usual time.

While the boat is sending, enemy ships with a radio direction finder can work out where it is. They check again and again until the message is over, so a shorter message gives them fewer chances. This is described on [Being found](/how-it-works/being-found/#radio).
