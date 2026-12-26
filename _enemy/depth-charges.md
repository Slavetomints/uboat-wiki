---
title: Depth charges
overview: true
names: [Mark VII, ashcan, wabo]
description: "Depth charges in UBOAT: how deep each British type goes off, how far the blast reaches, when it arrives and which ships carry it."
sources: { How deep they go: [data, code, sums], Cover from the blasts: [data, code], Accuracy: [data, code], Stress: [code], Who carries them: [data] }
---
{% assign rules = site.data.rules.data %}
A **depth charge** is a bomb that sinks and goes off at a set depth. Escorts and some aircraft drop them on a U-boat under water. A charge does not have to touch the boat, because the blast does damage through the water. During the war the British get types that go deeper and hit harder.

## How deep they go

{% depth_scale %}

<div class="scroll"><table class="data"><thead><tr><th>Type</th><th>British from</th><th class="n">Deepest</th><th class="n">Blast radius there</th><th class="n">Damage</th><th class="n">Blast reaches down to</th></tr></thead><tbody>
{% for c in site.data.depth_charges.data %}{% if c.british_from %}{% assign grow = c.max_depth | divided_by: rules.charge_growth_depth | plus: 1 %}<tr><td>{{ c.id | ref: "enemy" }}</td><td>{{ c.british_from | day }}</td><td class="n">{{ c.max_depth | num }} m</td><td class="n">{{ c.blast | times: grow | round }} m</td><td class="n">{{ c.damage }} to {{ c.damage | times: 2 }}</td><td class="n">{{ c.blast | times: grow | plus: c.max_depth | round }} m</td></tr>
{% endif %}{% endfor %}</tbody></table></div>

A charge goes off at the depth it was set to, or at its deepest if the boat is below that. The blast gets wider with depth: at {{ rules.charge_growth_depth }} m it would be twice as wide as at the surface.

A boat deeper than the number in the last column is out of reach of that type. Whether a boat can go that deep depends on its hull. Below the depths in this table it is lost, as described on [Diving deep](/how-it-works/diving-deep/).

<table class="data"><thead><tr><th>Boat</th><th class="n">Hull fails below</th></tr></thead><tbody>
{% for b in site.data.boats.data %}<tr><td>{{ b.id | ref: "boats" }}</td><td class="n">{{ b.crush | num }} m</td></tr>
{% endfor %}</tbody></table>

## Cover from the blasts

Each explosion makes noise that hides everything within {{ rules.blast_hide_m }} m, the U-boat and the escorts alike. Right next to it, sonar and hydrophones pick a boat up only {{ rules.blast_hide_percent }}% as well as normal, and hydrophones and sonar there reach only {{ rules.blast_hide_percent }}% as far. It fades with distance and is gone after {{ rules.blast_hide_seconds }} seconds. Several explosions add up.

## Accuracy

Escorts do not know the exact place of the boat, so their charges land some way off. The setting {{ "ai-difficulty" | ref: "settings" }} multiplies this error, and a bigger number means they miss by more.

{% assign e = site.data.difficulty.data | where: "id", "enemies" | first %}{% assign r = e.rows | where: "name", "Depth Charge Dropping Inaccuracy" | first %}<table class="data"><thead><tr><th>Enemies</th>{% for c in e.columns %}<th class="n">{{ c }}{% if forloop.index == 2 %} (Balanced){% endif %}</th>{% endfor %}</tr></thead><tbody><tr><td>Error</td>{% for v in r.values %}<td class="n">×{{ v }}</td>{% endfor %}</tr></tbody></table>

The error also grows with the depth of the boat.

## Stress

Every charge that goes off within {{ rules.charge_stress_m }} m of the boat adds {{ rules.charge_stress_percent }}% stress.

## Who carries them

These ships and aircraft can carry depth charges.

{% assign list = site.data.ships.data | concat: site.data.aircraft.data %}<ul class="names">{% for s in list %}{% if s.in_traffic %}{% assign has = false %}{% for c in s.charges %}{% if c.slot == "Depth charges" %}{% assign has = true %}{% endif %}{% endfor %}{% if has %}<li>{% if s.category contains "Aircraft" %}{{ s.id | ref: "aircraft" }}{% else %}{{ s.id | ref: "ships" }}{% endif %}</li>{% endif %}{% endif %}{% endfor %}</ul>
