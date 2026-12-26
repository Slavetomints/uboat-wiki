---
title: "Provisions issue"
data_id: "provisions-issue"
names: ["missing rations", "half empty cans", "improperly sealed cans", "improperly packaged food"]
---
{% assign ev = site.data.rules.data.events %}A **provisions issue** is a random event in *UBOAT* in which food from the port turns out to be spoiled or missing. It can happen once the boat has been at sea for more than {{ ev.days_out }} days, if one kind of food that was bought has more than {{ ev.food_min }} units left. It does not happen when {{ "food-management" | ref: "settings" }} is off.

## What happens

There is no choice. The boat loses {{ ev.lost_percent }}% of the food in question. The story depends on the kind of food:

- Canned food has either half empty cans or cans that were not sealed properly.
- All other food was packaged badly and got damp.

## Getting money back

The event writes a message about the bad supplies, which can be sent to headquarters by radio. It pays {{ ev.refund }} times the base price of the lost food. As with other messages, the pay goes down the longer it waits.
