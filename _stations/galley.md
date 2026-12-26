---
title: "Galley"
data_id: galley
names: [kitchen, cook, food, cooking]
---
{% assign s = page.data_id | find_row: "stations" %}{% assign fx = site.data.station_rules.data %}{% assign rules = site.data.rules.data %}
The **galley** is the kitchen of the boat. The crew eats the food that is stored here, and a cook makes it last longer.

## Food

The galley holds {{ fx.galley_kg }} kg of food. When it runs out, more is brought over from the [storage room](/stations/storage-room/). The kinds of food and how many days they last are on [Food](/supplies/food/) and in the [Food supplies calculator](/calculators/food-supplies/).

## Cook

One sailor can work as the cook. An officer with the personal skill {{ "cook" | ref: "crew" }} can do it as well, and raises discipline further than a sailor does.

| | With a cook | Without a cook |
|---|---|---|
| Food used | Normal | Up to {{ fx.cook_waste | round }}% more |
| Discipline | Rises with every extra kind of food in the galley | Falls by up to {{ fx.cook_text }} |

The effect of a missing cook does not come at once. It builds up over {{ fx.cook_minutes | round }} minutes after the cook leaves, and fades in the same way after a cook starts.

More kinds of food in the galley raise discipline, but they also make the crew eat more.
