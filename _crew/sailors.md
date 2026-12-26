---
title: Sailor specialities
layout: plain
names: [sailors, silent running, diving, specialization]
description: "The three sailor specialities in UBOAT and how many sailors of each still help."
sources: { All: [data, text, code] }
---
{% assign rules = site.data.rules.data %}
## The three

<table class="data"><thead><tr><th>Speciality</th><th>What it does</th></tr></thead><tbody>
{% for s in site.data.sailors.data %}<tr id="{{ s.id }}"><td>{{ s.name }}</td><td>{{ s.text }}</td></tr>
{% endfor %}</tbody></table>

## How many count

At most {{ rules.sailor_max }} sailors of each kind help at once. Wounded sailors don't count.
