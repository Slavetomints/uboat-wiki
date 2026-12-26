---
title: "Misdeed"
data_id: "misdeed"
names: ["court-martial", "kleptomaniac", "jokes", "rumors", "dissent", "communist narratives", "critique"]
---
{% assign ev = site.data.rules.data.events %}A **misdeed** is a random event in *UBOAT* in which a sailor breaks discipline or speaks against the government, and the skipper decides what to do about it. The game has no single name for the event and shows a title for each case. The skipper has to be fit, and the event only starts while the player looks at the map or at the cutaway view of the boat from far enough away.

## Breaking discipline

In {{ 100 | minus: ev.views_percent }}% of cases the sailor has done one of four things, each as likely as the others:

- **Critique:** criticised the decisions of the skipper.
- **Rumors:** spread rumours about an officer.
- **Jokes:** made fun of the skipper.
- **Kleptomaniac:** stolen from the rest of the crew.

| Choice | Discipline | Crew XP | The sailor |
|---|---|---|---|
| This needs to be handled by a court-martial. | No change | +{{ ev.court_xp }} | Is taken away in port |
| Let him off with a warning. | Falls by {{ ev.misdeed_discipline }}% | None | Stays |
{: .data}

## Speaking against the government

In the other {{ ev.views_percent }}% the sailor has doubted the reasons for the war (**Doubts**), talked about workers' rights and the failures of the Reich (**Communist narratives**) or criticised the Nazi government (**Dissent**).

| Choice | Discipline | Crew XP | The sailor |
|---|---|---|---|
| This needs to be handled by a court-martial. | No change | +{{ ev.court_xp }} | Is taken away in port |
| Suggest him to keep this more private. | No change | None | Stays |
{: .data}

Keeping quiet about it has no penalty of any kind.

## The court-martial

The sailor works as normal until the boat is back in port. Then they leave the crew for {{ ev.court_days[0] }} to {{ ev.court_days[1] }} days.
