---
title: "Mold"
data_id: "mold"
names: ["moldy food", "mouldy", "spoiled food"]
---
{% assign ev = site.data.rules.data.events %}**Mold** is a random event in *UBOAT* in which an officer finds mold on part of the food. It can happen once the boat has been at sea for more than {{ ev.days_out }} days, if one kind of food on board has more than {{ ev.food_min }} units left. It does not happen when {{ "food-management" | ref: "settings" }} is off.

## Choices

| Choice | Food | Discipline |
|---|---|---|
| Scrape the mold off and keep the food. | Lose {{ ev.mold_percent }}% of that food | Falls by {{ ev.mold_discipline }}% |
| Throw it all away. | Lose all of that food | No change |
{: .data}

Only one kind of food is affected. How discipline is regained is described in [Stress and discipline](/how-it-works/stress-and-discipline/), and how long the rest of the food lasts can be worked out with the [Food supplies calculator](/calculators/food-supplies/).
