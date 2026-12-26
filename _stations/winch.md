---
title: "Winch"
data_id: winch
names: [diver, diving suit, diver spot]
---
{% assign s = page.data_id | find_row: "stations" %}{% assign fx = site.data.station_rules.data %}{% assign rules = site.data.rules.data %}
The **winch** on the deck lifts a diver, or things the diver has found, from the sea bed.

## Diving to a wreck

The winch can only be used on the surface. When the player points at it, it shows whether the boat is above a wreck and how deep the wreck lies.

The diver has to have a {{ "diving-suit" | ref: "supplies" }}. An officer with the personal skill {{ "diverskill" | ref: "crew" }} works faster on the sea bed and lasts longer when the air supply is cut off. The crew member who pulls up the diver also carries them inside if they are hurt.
