---
title: "Hatches"
data_id: hatches
names: [doors, bulkheads, watertight doors, escape hatch]
---
{% assign s = page.data_id | find_row: "stations" %}{% assign fx = site.data.station_rules.data %}{% assign rules = site.data.rules.data %}
The **hatches** of a U-boat are the doors between its rooms and the openings in its hull. They keep water in one room, or out of the boat.

## Bulkhead doors

The rooms are separated by watertight doors. When a room floods, a closed door keeps the water in that room, and it holds up to {{ s.device.wet_atm }} atm of pressure. A door cannot be opened when the water behind it is more than {{ fx.hatch_water_m }} m deep and under more than {{ fx.hatch_atm }} atm. Before a door is closed, everyone in the room can be ordered out of it at the door.

## Outside hatches

The hatches in the deck and the conning tower are built for {{ s.device2.sea_atm }} atm of sea pressure, which is reached at about {{ s.device2.sea_atm | minus: 1 | times: 10 | round }} m. The hatches of the Type II boats are weaker. Below that depth they can begin to leak, and the chance grows with depth. The [Depth calculator](/calculators/depth/) shows it for each boat.

An outside hatch only opens when the deck is less than {{ fx.deck_hatch_m }} m under water.

Besides the hatches the crew uses every day, there are two special kinds. The evacuation hatch leads outside through a narrow shaft. The torpedo loading hatches are used to bring torpedoes on board.
