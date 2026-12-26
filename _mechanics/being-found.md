---
title: Being found
names: [detection, stealth, noise, visibility, silent running, sonar]
description: "How ships and aircraft find you in UBOAT: weather, noise, difficulty and radio direction finders."
sources: { Weather: [code], Your side: [data, code, sums], Your noise: [data, code], Hiding under water: [code, sums], From noticed to alarm: [code], Ships that are not alarmed: [code], Radio: [data, code], Difficulty: [data, code] }
---
{% assign rules = site.data.rules.data %}
Enemy ships and aircraft find a U-boat by sight, radar, sonar, hydrophone and radio direction finding. This article covers what makes the boat easier or harder to find, and what happens between the moment it is noticed and the alarm. The devices themselves are described on [Enemy equipment](/enemy-equipment/), and the [Being found calculator](/calculators/being-found/) works out the distances for a certain boat, speed and weather.

## Weather

Weather and darkness shorten the distances at which the enemy finds the boat. The same goes for the lookouts and the hydrophone of the boat itself, so bad weather hides both sides.

<div class="scroll"><table class="data"><thead><tr><th>Weather</th><th>What it does</th></tr></thead><tbody>
<tr><td>Night</td><td>Everyone sees less far, and a high moon gives some of it back</td></tr>
<tr><td>Cloud</td><td>Sight up to {{ rules.cloud_percent }}% shorter</td></tr>
<tr><td>Rain</td><td>Sight up to {{ rules.rain_percent }}% shorter, radar up to {{ rules.rain_radar_percent }}% shorter</td></tr>
<tr><td>Fog</td><td>Sight and radar both shorter</td></tr>
<tr><td>Rough sea, hydrophones</td><td>Worse from sea state {{ rules.sea_from }}, deaf at {{ rules.sea_deaf }}</td></tr>
<tr><td>Rough sea, sonar</td><td>Worse from sea state {{ rules.sea_from }}, useless at {{ rules.sea_blind }}</td></tr>
</tbody></table></div>

Sea state is the height of the waves on a scale. A rough sea fills the water with noise, which first makes hydrophones and sonar less reliable and in the end stops them from working.

## Your side

A U-boat is long and narrow, so it is a smaller target when it points at the enemy than when it shows its side. Pointing the bow or stern at a ship makes the boat {{ rules.end_on_percent }}% harder to see and {{ rules.end_on_sonar_percent }}% harder to find with sonar. Aircraft look down from above, so the direction of the boat matters less to them.

A periscope can be seen when it stands more than {{ rules.peri_up_m }} m out of the water. With the boat standing still it is {{ rules.peri_slow_percent }}% harder to see than at {{ rules.peri_kn }} knots. Only some radars can pick it up, and they are listed on [Radar and detectors](/how-it-works/radar-warning/).

## Your noise

Hydrophones pick up the noise of the boat. Most of it comes from the engines, and it grows with speed. Machines such as the pump and the compressors, and the crew itself, add to it. Several things change how much the boat is heard:

- The silent run order cuts the noise of the crew by {{ rules.silent_run_percent }}%.
- [Blue cabin lights](/how-it-works/cabin-lights/) cut it by {{ rules.blue_light_percent }}%.
- An officer with {{ "iron-fist" | ref: "crew" }} at the [command station](/stations/command-station/) cuts it further, and so do sailors with the [Silent running](/crew/sailors/) speciality.
- Loading torpedoes and playing music add noise.
- Firing a gun gives ships within {{ rules.gun_heard_km }} km a rough idea of where you are.
- A torpedo going off is noticed up to {{ rules.blast_heard_km }} km away, less at night and in bad weather.

## Hiding under water

The sea itself offers cover from sonar and hydrophones. There are four ways to use it.

- **The sound layer** is a depth in the sea below which sound carries badly. A boat under it is harder to find with both sonar and hydrophones. Every metre deeper helps, until {{ rules.layer_left_percent }}% is left at {{ rules.layer_fade_m }} m under it.
- **Other ships** drown out the boat. A surface ship within {{ rules.masked_km }} km covers its noise, and the closer and louder that ship is, the better this works. Sonar also gets up to {{ rules.masked_sonar_percent }}% worse.
- **The sea bed** makes it hard for sonar to tell the boat from the ground. This starts {{ rules.seabed_m }} m above it and also goes down to {{ rules.seabed_left_percent }}%. It makes no difference to hydrophones.
- **[Depth charge explosions](/enemy-equipment/depth-charges/#cover-from-the-blasts)** hide the boat for a short while.

The depth of the sound layer depends on the latitude. It lies deeper in the warm water of the south, and drifts up and down over time.

<table class="data"><thead><tr><th>Latitude</th><th class="n">Layer starts at</th></tr></thead><tbody>
<tr><td>65° north</td><td class="n">{{ rules.layer_north[0] }} to {{ rules.layer_north[1] }} m</td></tr>
<tr><td>50° north</td><td class="n">{{ rules.layer_mid[0] }} to {{ rules.layer_mid[1] }} m</td></tr>
<tr><td>35° north</td><td class="n">{{ rules.layer_south[0] }} to {{ rules.layer_south[1] }} m</td></tr>
</tbody></table>

The game compares the layer with the top of the conning tower, while the depth meter shows the depth of the deck. For the whole boat to be below the layer, the meter has to show a few metres more than the number in the table.

How deep each boat can go is on [Diving deep](/how-it-works/diving-deep/).

## From noticed to alarm

An enemy crew that notices the boat does not raise the alarm at once. It first needs some time to be sure. If it loses the boat before that time is up, there is no alarm. How long it takes depends on how the boat was noticed and on the setting {{ "detection-feedback" | ref: "settings" }}, whose choices are Normal, Limited and None.

<table class="data"><thead><tr><th>They noticed you by</th><th class="n">Normal</th><th class="n">Limited</th><th class="n">None</th></tr></thead><tbody>
{% for n in rules.noticed %}<tr><td>{{ n.how }}</td><td class="n">{{ n.normal }} s</td><td class="n">{{ n.limited }} s</td><td class="n">0 s</td></tr>
{% endfor %}</tbody></table>

The time is shorter in some cases, and an alarm spreads:

- Aircraft need {{ rules.noticed_aircraft_percent }}% less time than ships.
- Every other ship of the group that also notices you takes {{ rules.noticed_group_percent }}% off the time that is left.
- Once one of them is sure, the whole group knows.
- A ship stays alarmed for {{ rules.alarm_ship_minutes }} minutes after the last contact. Aircraft and shore batteries calm down after {{ rules.alarm_other_minutes }}.

## Ships that are not alarmed

An escort that does not know about the boat yet is less watchful, so a first approach is easier than getting away later. Its sonar has {{ rules.calm_sonar_percent }}% of the usual chance and its hydrophone {{ rules.calm_hydrophone_percent }}%. The Basic Hydrophone has {{ rules.calm_basic_percent }}%. In the dark its lookouts see {{ rules.calm_night_percent }}% as far. The ranges of its sonar and hydrophone stay the same, and only the chance to notice something goes down.

## Radio

Sending a message can give the boat away. Ships with a radio direction finder within {{ rules.finder_km }} km have a {{ rules.finder_percent }}% chance to catch it on Realistic travel, the default, and {{ rules.finder_percent_dynamic }}% on Dynamic, checked again and again until you stop sending. {{ "radio-usage-practice" | ref: "crew" }} makes messages shorter.

## Difficulty

The setting {{ "ai-difficulty" | ref: "settings" }} multiplies the ranges of the enemy.

{% include difficulty.html id="enemies" title="Enemies" only="Sight Range,Hydrophone Range,Radar Range" %}

