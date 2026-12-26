---
title: Being found
names: [detection, stealth, noise, visibility, silent running, sonar]
description: "How ships and aircraft find you in UBOAT: weather, noise, difficulty and radio direction finders."
sources: { Weather: [code], Your noise: [data, code], Ships that are not alarmed: [code], Radio: [data, code], Difficulty: [data, code] }
---
{% assign rules = site.data.rules.data %}
## Weather

<div class="scroll"><table class="data"><thead><tr><th>Weather</th><th>What it does</th></tr></thead><tbody>
<tr><td>Night</td><td>Everyone sees less far, and a high moon gives some of it back</td></tr>
<tr><td>Cloud</td><td>Sight up to {{ rules.cloud_percent }}% shorter</td></tr>
<tr><td>Rain</td><td>Sight up to {{ rules.rain_percent }}% shorter, radar up to {{ rules.rain_radar_percent }}% shorter</td></tr>
<tr><td>Fog</td><td>Sight and radar both shorter</td></tr>
<tr><td>Rough sea, hydrophones</td><td>Worse from sea state {{ rules.sea_from }}, deaf at {{ rules.sea_deaf }}</td></tr>
<tr><td>Rough sea, sonar</td><td>Worse from sea state {{ rules.sea_from }}, useless at {{ rules.sea_blind }}</td></tr>
</tbody></table></div>

The hydrophone line counts for your own set as well.

## Your noise

- Silent run cuts crew noise by {{ rules.silent_run_percent }}%.
- Blue lights cut it by {{ rules.blue_light_percent }}%.
- {{ "iron-fist" | ref: "crew" }} at the command station cuts it further, and so do sailors with the [Silent running](/crew/sailors/) speciality.
- Loading torpedoes and playing music are noise too.

## Ships that are not alarmed

An escort that does not know about you yet is less likely to notice you. Its sonar has {{ rules.calm_sonar_percent }}% of the usual chance and its hydrophone {{ rules.calm_hydrophone_percent }}%. The ranges stay the same.

The [Being found calculator](/calculators/being-found/) works out the distances for your boat, speed and weather.

## Radio

Sending a message can give you away. Ships with a radio direction finder within {{ rules.finder_km }} km have a {{ rules.finder_percent }}% chance to catch it on Realistic travel, the default, and {{ rules.finder_percent_dynamic }}% on Dynamic, checked again and again until you stop sending. {{ "radio-usage-practice" | ref: "crew" }} makes messages shorter.

## Difficulty

{% include difficulty.html id="enemies" title="Enemies" only="Sight Range,Hydrophone Range,Radar Range" %}

The sets and their ranges are on [Enemy equipment](/enemy-equipment/).
