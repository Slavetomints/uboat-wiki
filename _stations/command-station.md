---
title: "Command station"
data_id: command-station
names: [combat station, officer in command, battle station]
---
{% assign s = page.data_id | find_row: "stations" %}{% assign fx = site.data.station_rules.data %}{% assign rules = site.data.rules.data %}
The **command station** is the place in the control room where officers lead the crew during a fight. What it does depends on the class and the skills of the officer who stands there.

## When it can be used

Officers can only work here while the alarm is on. They do not leave to rest until the fight is over, although they can be given other work at any time. Every officer at the station can bring sailors along, and for some officers those sailors make the effect stronger.

## What each officer brings

The table compares what the game does with what its description says. The two are not always the same.

| Officer or skill | What it does | What the game says |
|---|---|---|
| {{ "leader" | ref: "crew" }} | All work on the boat goes {{ fx.lead_each }}% better, with or without extra sailors | {{ fx.lead_each }}% better for each extra sailor |
| {{ "engineer" | ref: "crew" }} | The extra sailors look for hidden flaws and guard the devices | Devices take 10% less damage for each extra sailor |
| {{ "radioman" | ref: "crew" }} | The same as an engineer | The extra sailors look for hidden flaws |
| {{ "specialist" | ref: "crew" }} | Nothing on top of the effect of the class | Work goes 5% better |
| {{ "pyrotechnic" | ref: "crew" }} | Torpedoes do {{ rules.pyrotechnic_percent }}% more damage | The same |
| {{ "iron-fist" | ref: "crew" }} | Noise from the crew and from loading is {{ rules.fist_noise_percent }}% lower, and another {{ rules.fist_sailor_percent }} points for each extra sailor | The same |
| {{ "leader-personal-skills" | ref: "crew" }} | Stress grows {{ rules.personal_stress_percent }}% slower, and another {{ rules.personal_sailor_percent }} points for each extra sailor | The same |

The bonus of the leader covers torpedo loading, repairs, working out torpedo courses and the distance lookouts see. The alarm gives another {{ rules.alarm_work_percent }}% by itself, also when nobody stands at the station.

## Guarding devices

Sailors who came with an engineer or a radioman change how much damage the devices on the boat take. Leaks and other damage from sea pressure become less likely. Damage from explosions is handled the other way round: the game divides by the number it multiplies with for sea pressure, so devices take more damage. This was read from the game's code and has not been tested in the running game.

| Extra sailors | Damage from sea pressure | Damage from explosions | Sea pressure, with {{ "thrifty" | ref: "crew" }} | Explosions, with {{ "thrifty" | ref: "crew" }} |
|---|---|---|---|---|
{% for g in fx.guard %}| {{ g.sailors }} | {{ g.sea | round }}% less likely | {{ g.blast | round }}% more | {{ g.sea_mechanic | round }}% less likely | {{ g.blast_mechanic | round }}% more |
{% endfor %}

## Hidden flaws

An explosion that does not break a device can leave a hidden flaw in it. The crew does not know about a flaw until it shows itself, or until the sailors of an engineer or radioman at this station find it. Once found, it can be repaired like other damage.

| Flaw | What happens |
|---|---|
| Weak to damage | The next explosion does {{ fx.flaw_times }} times as much damage to the device |
| Weak to pressure | The device breaks completely once the boat has been below a certain depth for {{ fx.flaw_wait }} seconds. That depth is picked at random between the depth of the boat at that moment and {{ fx.flaw_depth }} m |
| Unsafe to use | The device breaks completely the next time it is switched on |
