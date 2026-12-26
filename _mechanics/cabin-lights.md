---
title: Cabin lights
names: [lighting, red light, blue light, white light, light switch]
description: "Cabin lights in UBOAT: what white, red and blue light do to discipline, night sight, noise and air."
sources: { What each colour does: [data, code, sums] }
---
{% assign rules = site.data.rules.data %}
The **cabin lights** of a U-boat can be switched between white, red and blue. Each colour changes something about the crew. They are changed at the [light switch](/stations/light-switch/) in the control room, or by the Lighting management order.

## What each colour does

<table class="data"><thead><tr><th>Colour</th><th>Effect</th></tr></thead><tbody>
<tr><td>Normal (white)</td><td>Discipline comes back {{ rules.light_white_percent }}% faster</td></tr>
<tr><td>Red</td><td>Lookouts get back part of the sight they lose to darkness and cloud</td></tr>
<tr><td>Blue</td><td>Crew noise {{ rules.blue_light_percent }}% lower, air lasts longer because the crew uses {{ rules.light_air_percent }}% less</td></tr>
</tbody></table>

Red light only helps when darkness or cloud has shortened what they see. In clear daylight it does nothing. The more sight the dark has taken, the more red light gives back. When the dark has cut sight to a third, lookouts see {{ rules.light_red_example }}% further with it.

With the Lighting management order the crew switches the colours by itself.

## See also

- [Being found](/how-it-works/being-found/#your-noise)
- [Stress and discipline](/how-it-works/stress-and-discipline/#getting-discipline-back)
