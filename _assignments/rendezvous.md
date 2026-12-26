---
title: "Rendezvous"
data_id: "rendezvous"
order: 8
names: ["mission"]
---
{% assign g = site.data.walk.data.asg %}{% assign a = page.data_id | find_row: "assignments" %}{% assign rules = site.data.rules.data %}
**Rendezvous** is an assignment in <i>UBOAT</i> in which the boat meets a Japanese submarine, a {{ "type-b1" | ref: "ships" }}, at sea and hands over cargo. It is given out from {{ a.first | day }} to {{ a.last | day }}. The first meeting gives the achievement {{ "japanese-friends" | ref: "achievements" }}.

## Course

The boat carries {{ g.meet_crates[0] }} to {{ g.meet_crates[1] }} crates and one or two passengers. The crates need free slots in the main storage. The Japanese submarine appears once the boat has reached the agreed square on the map.

The cargo is handed over by a delegation that is sent across to the other submarine, with the choice "Ask, if they are ready to load the cargo." New orders follow over the radio.

## Deadline

The assignment is cancelled if the boat does not reach the square in time. The time limit is what it takes to sail there in a straight line at {{ g.meet_kmh }} km/h. If the assignment is previewed on the map before it is accepted, {{ g.meet_extra_days }} days are added.
