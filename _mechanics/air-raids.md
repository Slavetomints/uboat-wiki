---
title: Air raids
names: [bombing, port raid]
description: "Air raids on ports in UBOAT: the chance for every port by day and at night."
sources: { All: [data, code] }
---
{% assign rules = site.data.rules.data %}
An **air raid** is an attack by enemy aircraft on a port while the U-boat is there or has just left.

Each time the boat comes into port, the game decides whether a raid will follow. If it does, the raid comes at one of two moments: while the boat gets ready to leave, or just after it has cast off. There is at most one raid for each stay, and none before the first assignment of a campaign.

## Chance by port

Only some ports are raided, and the chance is different for each. It is lower at night. Fog or rain over the port stops a raid that was planned.

<table class="data"><thead><tr><th>Port</th><th class="n">By day</th><th class="n">At night</th></tr></thead><tbody>
{% assign raided = site.data.ports.data | sort: "raid" | reverse %}{% for r in raided %}{% if r.raid > 0 %}<tr><td>{{ r.id | ref: "ports" }}</td><td class="n">{{ r.raid | times: 100 | round }}%</td><td class="n">{{ r.raid | times: rules.raid_night | times: 100 | round: 1 | num }}%</td></tr>
{% endif %}{% endfor %}</tbody></table>

Ports that are not in the table are never raided.
