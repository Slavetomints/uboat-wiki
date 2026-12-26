---
title: "Ace"
data_id: "ace"
---
{% assign p = page.data_id | find_row: "perks" %}{% assign d = p.does %}## Effect

Every [holiday](/crew/holidays/) costs {{ d.holidays }}% less while the skipper has this skill. It also makes the holiday {{ "eagles-nest" | ref: "holidays" }} available, which can otherwise be bought with {{ "unlock-eagles-nest-vacation" | ref: "reputation", "reputation" }}.
