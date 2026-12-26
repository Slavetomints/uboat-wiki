---
title: "Ace"
data_id: "ace"
---
{% assign p = page.data_id | find_row: "perks" %}{% assign d = p.does %}## In numbers

- Every [holiday](/crew/holidays/) costs {{ d.holidays }}% less.
- {{ "eagles-nest" | ref: "holidays" }} can be picked.
