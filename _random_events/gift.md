---
title: "Gift"
data_id: "gift"
names: ["champagne", "champagne found", "Dönitz gift"]
---
{% assign ev = site.data.rules.data.events %}**Gift** is a random event in *UBOAT* in which an officer finds {{ "champagne" | ref: "supplies" }} in a storage crate, with a note of congratulations signed by Karl Dönitz.

## When it happens

The skipper must have received a [medal](/medals/) after the last assignment, and the boat must have been at sea for less than {{ ev.gift_days }} days. The item storage needs a free slot.

## What it gives

The boat gets the champagne for free. What it does when the crew drinks it is described on the page {{ "champagne" | ref: "supplies" }}.
