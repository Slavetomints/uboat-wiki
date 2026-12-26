---
title: "Fresh Air..."
data_id: "fresh-air"
group: "Your boat"
names: ["sea floor", "bottom"]
---
{% assign n = page.data_id | find_row: "achievements" %}{% assign n = n.needs %}Hit the sea floor with your deck deeper than {{ n.depth }} m while the displacement readout says {{ n.displacement }} or less. Then get back to the surface.

## Getting there

1. Go somewhere with the bottom a little deeper than {{ n.depth }} m, and shallower than your boat can take.
2. Let the boat get heavy until it sinks to the bottom.
3. Pump out, blow the tanks and surface.

Every boat's limit is on its page, and [Diving deep](/how-it-works/diving-deep/) shows them side by side.
