---
title: "Rendezvous"
data_id: "rendezvous"
order: 8
names: ["mission"]
---
{% assign a = page.data_id | find_row: "assignments" %}Meet a Japanese submarine ({{ "type-b1" | ref: "ships" }}) in an agreed map square and hand over crates.

## When

Only from {{ a.first | day }} to {{ a.last | day }}.

## Achievement

The first meeting gives {{ "japanese-friends" | ref: "achievements" }}.
