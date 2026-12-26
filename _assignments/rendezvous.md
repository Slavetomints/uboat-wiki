---
title: "Rendezvous"
data_id: "rendezvous"
order: 8
names: ["mission"]
---
{% assign g = site.data.walk.data.asg %}{% assign a = page.data_id | find_row: "assignments" %}Meet a Japanese submarine ({{ "type-b1" | ref: "ships" }}) in an agreed map square and hand over crates.

## When

Only from {{ a.first | day }} to {{ a.last | day }}.

## Achievement

The first meeting gives {{ "japanese-friends" | ref: "achievements" }}.

## How it goes

- You carry {{ g.meet_crates[0] }} to {{ g.meet_crates[1] }} crates and one or two passengers. The crates need free slots in the main storage.
- There is a deadline, and the mission is cancelled if you are not in the square by then. You get the time it takes to sail there in a straight line at {{ g.meet_kmh }} km/h. Previewing the assignment on the map adds {{ g.meet_extra_days }} days.
- The submarine shows up once you are in the square.
- Send a delegation and pick "Ask, if they are ready to load the cargo."
- Then wait for orders over the radio.
