---
title: "Personal message"
data_id: "personal-message"
names: ["news from home", "telegram", "birth", "wedding"]
---
{% assign ev = site.data.rules.data.events %}A **personal message** is a random event in *UBOAT* in which the radio receives news from home for one of the sailors. It can come once the boat has been at sea for more than {{ ev.days_out }} days.

## What happens

The flotilla sends a short message about the family of a sailor. After it has been read, the sailor gets an exclamation mark, and the skipper can go and tell them. Only the skipper can do this. The skipper then gets {{ ev.news_xp }} XP and the crew {{ ev.news_crew_xp }} XP. Nothing is lost if the news is never passed on.

## The messages

There are ten different messages:

| News | When |
|---|---|
| A daughter is born | Any time |
| A son is born | Any time |
| A sister has had a daughter | Any time |
| A brother is promoted to sergeant | Any time |
| The father has recovered from an illness | Any time |
| A sister has married | After {{ ev.news_long_days }} days at sea |
| The parents celebrate 50 years of marriage | After {{ ev.news_long_days }} days at sea |
| The fiancée has joined the Red Cross | After {{ ev.news_long_days }} days at sea |
| A son has passed his exams with honours | After {{ ev.news_long_days }} days at sea |
| A friend is getting married | After {{ ev.news_long_days }} days at sea |
{: .data}

The days are counted from the start of the patrol, so the last five only come up on very long ones. A message that has been used becomes less likely to come again.
