---
title: Convoys
names: [convoy routes, convoy size, escorts, HX, SC, "ON", PQ, tonnage]
description: "Every convoy route in UBOAT with its ports and dates, how many merchant ships and escorts sail in it, and what the convoy size setting changes."
sources: { Lead: [text, data], Make-up: [data, code, sums], Size of convoys: [data, code, sums], Routes: [data], Departures: [data, code], Speed and course: [data, code] }
---
{% assign c = site.data.convoys.data %}{% assign base = c.fleets[0] %}
A **convoy** is a group of merchant ships that crosses the sea together under the protection of warships. In *UBOAT* the convoys sail between fixed ports on fixed routes, each with the code that the real series had.

## Make-up

The game draws the ships of each convoy one kind at a time. On the default setting a convoy has {{ base.merchants[0] }} to {{ base.merchants[1] }} merchant ships and up to {{ base.escorts[1] }} escorts. The usual convoy has about {{ base.usual[0] | round }} merchant ships and {{ base.usual[1] | round }} escorts.

{% assign sea = c.routes[0] %}{% assign coast = c.routes | where: "code", "FN" | first %}<table class="data"><thead><tr><th>Escort</th><th>Ocean convoys</th><th>Coastal convoys</th></tr></thead><tbody>
{% assign kinds = "Destroyer,Corvette,Escort Carrier" | split: "," %}{% for k in kinds %}<tr><td>{% if k == "Escort Carrier" %}Aircraft carriers{% else %}{{ k }}s{% endif %}</td><td>{% for p in sea.kinds[k] %}{% if p > 0 %}{{ forloop.index0 }}: {{ p }}%{% unless forloop.last %}<br>{% endunless %}{% endif %}{% endfor %}</td><td>{% if coast.kinds[k] %}{% for p in coast.kinds[k] %}{% if p > 0 %}{{ forloop.index0 }}: {{ p }}%{% unless forloop.last %}<br>{% endunless %}{% endif %}{% endfor %}{% else %}None{% endif %}</td></tr>
{% endfor %}</tbody></table>

The table gives the chance of each number of ships. The merchant ships start at three, freighters on the ocean and coasters along the coast. More are added until there are {{ c.per_escort[0] }} to {{ c.per_escort[1] }} times as many of them as escorts. The game files also name tankers and cruisers for most routes, but with chances that always come out as none.

The files list types of ship, and the port sends what it has. If a port has no ship of a type left, the convoy sails without it.

## Size of convoys

The setting {{ "size-of-convoys" | ref: "settings" }} multiplies the number of ships before the extra merchant ships are added. Aircraft carriers are not multiplied.

<div class="scroll"><table class="data"><thead><tr><th>Setting</th><th class="n">Merchant ships</th><th class="n">On average</th><th class="n">Escorts</th><th class="n">On average</th></tr></thead><tbody>
{% for f in c.fleets %}<tr><td>{{ f.name }}</td><td class="n">{% if f.merchants[0] == f.merchants[1] %}{{ f.merchants[0] }}{% else %}{{ f.merchants[0] }} to {{ f.merchants[1] }}{% endif %}</td><td class="n">{{ f.usual[0] | round: 1 }}</td><td class="n">{{ f.escorts[0] }} to {{ f.escorts[1] }}</td><td class="n">{{ f.usual[1] | round: 1 }}</td></tr>
{% endfor %}</tbody></table></div>

The numbers are for the ocean routes. Because merchant ships are added for each escort, the step from default to large changes little.

## Routes

<div class="scroll"><table class="data sortable"><thead><tr><th>Code</th><th>From</th><th>To</th><th>First</th><th>Last</th><th class="n">Hours for each ship</th><th class="n">Hours, late</th></tr></thead><tbody>
{% for x in c.routes %}{% if x.code %}<tr><td>{{ x.code }}</td><td>{{ x.start | ref: "ports" }}</td><td>{{ x.to | ref: "ports" }}</td><td data-sort="{{ x.opens }}">{{ x.opens | day }}</td><td data-sort="{{ x.closes | default: '1945-05-08' }}">{% if x.closes %}{{ x.closes | day }}{% else %}End of the war{% endif %}</td><td class="n">{{ x.hours }}</td><td class="n">{{ x.hours_late }}</td></tr>
{% endif %}{% endfor %}</tbody></table></div>

HX has two rows because its ships take one of two courses. Germany and Italy have convoys of their own between {{ "la-spezia-port" | ref: "ports" }} and {{ "port-of-tunis" | ref: "ports" }}, with two freighters and a destroyer. They run from {% assign ax = c.routes | where: "start", "la-spezia-port" | first %}{{ ax.opens | day }} to {{ ax.closes | day }}.

## Departures

A port gathers the ships of a convoy one after another. The table shows about how many hours it takes to add one ship. When the convoy is complete it leaves, unless the U-boat is close to the port. The next convoy of the same route cannot leave while the last one is still at sea.

Traffic grows during the campaign. Over {{ c.growth_days | num }} days, a little more than four and a half years, the pace of most routes rises evenly. {% assign g1 = c.routes | where: "code", "HX" | first %}The ocean routes end up {{ g1.grows }} times as fast and the coastal ones {{ coast.grows }} times. The last two columns show the pace at the start and at the end. Where both columns are the same, the pace does not change.

## Speed and course

A convoy travels at {{ c.speed[0] }} to {{ c.speed[1] }}% of the speed that its ships could reach together. The share is drawn once for each convoy. Its course runs through fixed points, and the game moves each point by a random distance. On the open Atlantic a point can be moved by several hundred kilometres, so two convoys of the same route rarely follow the same line.
