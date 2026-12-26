---
title: Being found
names: [detection, stealth, noise, visibility, silent running, sonar]
description: "How ships and aircraft find you in UBOAT: weather, noise, difficulty and radio direction finders."
sources: { Weather: [code], Your side: [data, code, sums], Your noise: [data, code], Hiding under water: [code, sums], From noticed to alarm: [code], Ships that are not alarmed: [code], Radio: [data, code], Difficulty: [data, code] }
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

## Your side

Pointing your bow or stern at them makes you {{ rules.end_on_percent }}% harder to see and {{ rules.end_on_sonar_percent }}% harder to find with sonar than showing them your side. Aircraft lose less.

A periscope can only be seen when it is raised more than {{ rules.peri_up_m }} m. Standing still makes it {{ rules.peri_slow_percent }}% harder to see than at {{ rules.peri_kn }} knots. Which radars can see it is on [Radar and detectors](/how-it-works/radar-warning/).

## Your noise

- Silent run cuts crew noise by {{ rules.silent_run_percent }}%.
- [Blue lights](/how-it-works/cabin-lights/) cut it by {{ rules.blue_light_percent }}%.
- {{ "iron-fist" | ref: "crew" }} at the command station cuts it further, and so do sailors with the [Silent running](/crew/sailors/) speciality.
- Loading torpedoes and playing music are noise too.
- Firing a gun gives ships within {{ rules.gun_heard_km }} km a rough idea of where you are.
- A torpedo going off is noticed up to {{ rules.blast_heard_km }} km away, less at night and in bad weather.

## Hiding under water

- The sound layer hides you from sonar and hydrophones. Every metre below it helps, until {{ rules.layer_left_percent }}% is left at {{ rules.layer_fade_m }} m under it.
- Another surface ship within {{ rules.masked_km }} km covers your noise. The closer and louder it is, the better it works. Sonar also gets up to {{ rules.masked_sonar_percent }}% worse.
- Close to the sea bed, sonar has trouble telling you apart. That starts {{ rules.seabed_m }} m above it and also goes down to {{ rules.seabed_left_percent }}%. Hydrophones don't care.
- [Depth charge explosions](/enemy-equipment/depth-charges/#cover-from-the-blasts) hide you for a short while.

The layer lies deeper in warm water and drifts up and down over time.

<table class="data"><thead><tr><th>Latitude</th><th class="n">Layer starts at</th></tr></thead><tbody>
<tr><td>65° north</td><td class="n">{{ rules.layer_north[0] }} to {{ rules.layer_north[1] }} m</td></tr>
<tr><td>50° north</td><td class="n">{{ rules.layer_mid[0] }} to {{ rules.layer_mid[1] }} m</td></tr>
<tr><td>35° north</td><td class="n">{{ rules.layer_south[0] }} to {{ rules.layer_south[1] }} m</td></tr>
</tbody></table>

The layer is measured from the top of the conning tower and the depth meter from the deck, so the meter has to show a few metres more.

How deep your boat can go is on [Diving deep](/how-it-works/diving-deep/).

## From noticed to alarm

A crew that notices you needs a moment before it raises the alarm. If they lose you before the time is up, there is no alarm. The Detection feedback setting decides how long that is.

<table class="data"><thead><tr><th>They noticed you by</th><th class="n">Normal</th><th class="n">Limited</th><th class="n">None</th></tr></thead><tbody>
{% for n in rules.noticed %}<tr><td>{{ n.how }}</td><td class="n">{{ n.normal }} s</td><td class="n">{{ n.limited }} s</td><td class="n">0 s</td></tr>
{% endfor %}</tbody></table>

- Aircraft need {{ rules.noticed_aircraft_percent }}% less time.
- Every other ship of the group that also notices you takes {{ rules.noticed_group_percent }}% off the time that is left.
- Once one of them is sure, the whole group knows.
- A ship stays alarmed for {{ rules.alarm_ship_minutes }} minutes after the last contact. Aircraft and shore batteries calm down after {{ rules.alarm_other_minutes }}.

## Ships that are not alarmed

An escort that does not know about you yet is less likely to notice you. Its sonar has {{ rules.calm_sonar_percent }}% of the usual chance and its hydrophone {{ rules.calm_hydrophone_percent }}%. The Basic Hydrophone has {{ rules.calm_basic_percent }}%. In the dark its lookouts see {{ rules.calm_night_percent }}% as far. Sonar and hydrophone ranges stay the same.

The [Being found calculator](/calculators/being-found/) works out the distances for your boat, speed and weather.

## Radio

Sending a message can give you away. Ships with a radio direction finder within {{ rules.finder_km }} km have a {{ rules.finder_percent }}% chance to catch it on Realistic travel, the default, and {{ rules.finder_percent_dynamic }}% on Dynamic, checked again and again until you stop sending. {{ "radio-usage-practice" | ref: "crew" }} makes messages shorter.

## Difficulty

{% include difficulty.html id="enemies" title="Enemies" only="Sight Range,Hydrophone Range,Radar Range" %}

The sets and their ranges are on [Enemy equipment](/enemy-equipment/).
