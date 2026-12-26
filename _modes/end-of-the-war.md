---
title: "End of the war"
data_id: "end-of-the-war"
names: ["surrender", "scuttling", "ending", "May 1945", "how to finish the game"]
---
{% assign e = site.data.rules.data.ending %}The **end of the war** closes a campaign of *UBOAT* in May 1945. The player surrenders or scuttles the boat, and a summary of the whole career follows.

## Dates

| Date | What happens |
|---|---|
| {{ e.scuttle | day }} | The boat can be scuttled. No new [side missions](/side-missions/) start |
| {{ e.message | day }} | The {{ "surrender" | ref: "events" }} arrives |
| {{ e.over | day }} | Germany surrenders. The current assignment is cancelled |
{: .data}

## Ways to finish

**Scuttling** is possible from {{ e.scuttle | day }}. The boat has to be within {{ e.km }} km of land or near a port, and no enemy may be close enough to be a danger. From {{ e.over | day }} a boat near a port surrenders there instead.

**Surrendering to a warship** is possible from {{ e.over | day }}. A boat that is at sea on that day gets a last order to surrender to the nearest enemy warship or to scuttle near a coast. A boat that has become a renegade by attacking its own side cannot surrender to a warship.

**In port** the game surrenders the boat by itself on {{ e.over | day }}.

## Summary

The last screen says where and how the service ended and how long it lasted. It lists the patrols, the special missions, the ships sunk, the Iron Crosses and the dead of the crew.

## Achievements

Three achievements are given for finishing a campaign: {{ "the-long-haul" | ref: "achievements" }}, {{ "war-and-peace" | ref: "achievements" }} and {{ "argentinian-escape" | ref: "achievements" }}. The game does not check for them if the boat is in port on the last day.
