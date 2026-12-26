---
title: Popular mods
names: [best mods, mod list, UBE, U-Boat Expanded, TDC mod, Iron Coffins, Grey wolves, Workshop mods, most subscribed]
description: "The 50 most subscribed UBOAT mods on the Steam Workshop, with what each one does, how many players use it and when it was last updated."
sources: { All: [ws-hub] }
---
{% assign w = site.data.workshop.data %}<article class="entry" markdown="1">
<h1>Popular mods</h1>
<div class="prose wide" markdown="1">
These are the {{ w.mods.size }} **mods** for *UBOAT* that the most players have ever subscribed to on the Steam Workshop, as counted on {{ w.read | day }}. The descriptions follow what the authors say about their mods. They have not been tested for this wiki. How to install them is on the page [Mods]({{ '/mods/' | relative_url }}).

A mod that has not been updated for a long time may not work with the current version of the game.

{% for g in site.data.mod_notes %}
## {{ g.name }}

<div class="scroll"><table class="data"><thead><tr><th>Mod</th><th>What it does</th><th class="n">Subscribers</th><th class="n">All time</th><th>Updated</th></tr></thead><tbody>{% for m in w.mods %}{% assign note = g.mods[m.id] %}{% if note %}<tr><td><a href="{{ m.link }}">{{ m.name | escape }}</a></td><td>{{ note }}</td><td class="n">{{ m.now | num }}</td><td class="n">{{ m.ever | num }}</td><td>{{ m.updated | day }}</td></tr>{% endif %}{% endfor %}</tbody></table></div>
{% endfor %}
</div></article>
