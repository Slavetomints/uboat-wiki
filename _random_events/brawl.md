---
title: "Brawl"
data_id: "brawl"
names: ["fight", "crew brawl", "girl photo"]
---
{% assign ev = site.data.rules.data.events %}**Brawl** is a random event in *UBOAT* in which one sailor beats up another over an insult about his girlfriend.

## When it happens

The skipper has to be fit. The event only starts while the player looks at the map or at the cutaway view of the boat from far enough away.

## Choices

| Choice | Discipline | Crew XP | The attacker |
|---|---|---|---|
| This needs to be handled by a court-martial. | No change | +{{ ev.court_xp }} | Is taken away in port |
| Let him off with a warning. | Falls by {{ ev.brawl_discipline }}% | None | Stays |
{: .data}

The other sailor is knocked out and bleeding with either choice, and has to be [treated](/stations/).

## The court-martial

The sailor works as normal until the boat is back in port. Then they leave the crew for {{ ev.court_days[0] }} to {{ ev.court_days[1] }} days.
