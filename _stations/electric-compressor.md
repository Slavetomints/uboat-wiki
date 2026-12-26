---
title: "Electric compressor"
data_id: electric-compressor
names: [compressor, compressed air]
---
{% assign s = page.data_id | find_row: "stations" %}{% assign fx = site.data.station_rules.data %}{% assign rules = site.data.rules.data %}
The **electric compressor** is a machine that fills the flasks of compressed air with power from the battery. Every U-boat has one, and the Type II boats have no other compressor.

## Compressed air

The boat blows its [ballast tanks](/stations/valves/) with compressed air to come up. Every time it does, the pressure in the flasks drops, and a compressor has to fill them again. The flasks count as full above {{ fx.flask_atm }} atm. Filling goes slower the fuller they are.

{% assign e = "diesel-compressor" | find_row: "stations" %}On the Type VII boats there is also a [diesel compressor](/stations/diesel-compressor/). The electric one is slower but quieter, and it uses battery power in place of fuel.

| | Electric compressor | Diesel compressor |
|---|---|---|
| Speed | {{ s.device.compression }} | {{ e.device.compression }} |
| Noise | {{ s.device.noise }} | {{ e.device.noise }} |
| Runs on | Battery | Diesel fuel |

## Effect on the air inside

The compressor takes its air from inside the boat, which is the same air the crew breathes. When fresh air comes in, on the surface or through a snorkel, it uses only {{ fx.compress_air | round }}% as much of it. Under water it makes the air run out sooner.
