---
title: "Diesel compressor"
data_id: diesel-compressor
names: [Junkers compressor, compressed air]
---
{% assign s = page.data_id | find_row: "stations" %}{% assign fx = site.data.station_rules.data %}{% assign rules = site.data.rules.data %}
The **diesel compressor** is a machine in the stern torpedo room of the Type VII boats that fills the flasks of compressed air. The game adds it to boats from January 1940.

## Compressed air

The boat blows its [ballast tanks](/stations/valves/) with compressed air to come up. Every time it does, the pressure in the flasks drops, and a compressor has to fill them again. The flasks count as full above {{ fx.flask_atm }} atm. Filling goes slower the fuller they are.

{% assign e = "electric-compressor" | find_row: "stations" %}The diesel compressor runs on diesel fuel, so it leaves the battery alone. It is much faster than the [electric compressor](/stations/electric-compressor/), and louder.

| | Diesel compressor | Electric compressor |
|---|---|---|
| Speed | {{ s.device.compression }} | {{ e.device.compression }} |
| Noise | {{ s.device.noise }} | {{ e.device.noise }} |
| Runs on | Diesel fuel | Battery |

## Effect on the air inside

The compressor takes its air from inside the boat, which is the same air the crew breathes. When fresh air comes in, on the surface or through a snorkel, it uses only {{ fx.compress_air | round }}% as much of it. Under water it makes the air run out sooner.
