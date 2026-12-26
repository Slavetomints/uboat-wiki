---
title: Reward skills
layout: plain
names: [perks, Ace, Bullseye, Daredevil, Silent Run, Tight Packing, Quick Loading, Torpedo Crisis Veteran, A Matter of Survival]
description: "Every skill that campaign objectives give your crew in UBOAT, who gets it and what it does."
sources: { All: [text, data] }
---
These skills can't be bought with skill points. Each one is a reward for a campaign objective, and later recruits get it as well.

{% for p in site.data.perks.data %}<h2 id="{{ p.id }}">{{ p.name }}</h2>
<table class="data"><tbody><tr><td>Who</td><td>{{ p.who }}</td></tr><tr><td>From</td><td>{{ p.objective | ref: "objectives" }}{% assign o = p.objective | find_row: "objectives" %}{% if o.grt or o.counts %}, {{ p.stage }} stage{% endif %}</td></tr></tbody></table>
<blockquote>{{ p.text | paragraphs }}</blockquote>
{% endfor %}
