---
title: "Deck storage"
data_id: deck-storage
names: [deck cargo, floating cargo]
---
{% assign s = page.data_id | find_row: "stations" %}{% assign fx = site.data.station_rules.data %}{% assign rules = site.data.rules.data %}
The **deck storage** is a place on the deck of the boat where large objects are tied down, such as containers found floating in the sea.

## Use

When the crew picks up something too big to carry inside, it is fastened to the deck. A crew member can then open it and take out what it holds. One object fits at a time, so taking a new one on board throws the old one away.

The deck storage is outside the hull and does not survive a dive. When the deck goes more than {{ fx.deck_cargo_m }} m under water, the object and everything in it are lost.
