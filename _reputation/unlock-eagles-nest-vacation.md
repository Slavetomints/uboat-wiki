---
title: "Access to Eagle's Nest"
data_id: "unlock-eagles-nest-vacation"
order: 6
---
{% assign r = page.data_id | find_row: "reputation" %}It opens {{ "eagles-nest" | ref: "holidays" }}. The purchase only shows up from {{ r.opens | day }}. The {{ "ace" | ref: "perks" }} skill opens the same holiday without paying.
