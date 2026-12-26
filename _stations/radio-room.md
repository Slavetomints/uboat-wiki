---
title: "Radio room"
data_id: radio-room
names: [radio, Funkraum, Enigma, messages, wireless]
---
{% assign s = page.data_id | find_row: "stations" %}{% assign fx = site.data.station_rules.data %}{% assign rules = site.data.rules.data %}
The **radio room** is the place on board where messages are sent and received. Orders and news from headquarters arrive here.

## Operator

A {{ "radioman" | ref: "crew" }} works at full speed. Officers of other classes only reach {{ fx.radio_other | round }}%. A sailor can stand the radio watch in place of an officer, but only receives messages and cannot send any.

One sailor can help the officer, and the radio then reaches {{ fx.radio_range | round }}% further in both directions. The description in the game also says that messages take half the time, but the sailor does not change that.

The skill {{ "radio-usage-practice" | ref: "crew" }} makes receiving {{ rules.radio_receive | minus: 1 | times: 100 | round }}% faster and brings the time to send a message down to {{ rules.radio_send | times: 100 | round }}%.

## Depth

The radio works best on the surface. It starts to lose range when the deck is {{ fx.radio_from }} m under water, and at {{ fx.radio_gone }} m nothing gets through any more.

## Being located

Enemy ships can work out the direction a transmission comes from. Which ships can do that, and from when, is on [Radio direction finders](/enemy-equipment/radio-direction-finders/).
