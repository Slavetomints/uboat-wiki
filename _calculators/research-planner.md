---
title: Research planner
order: 12
calc: research
uses: [projects]
gives: The order to run headquarters projects in, when they finish and the reputation they cost
names: [headquarters planner, research calculator, projects, tech tree, unlock]
description: "UBOAT research planner: pick the upgrades and torpedoes you want and get the project order, finish dates and reputation cost."
sources: { Time: [data, code], Reputation: [data, code], Not included: [data, code] }
---
{% assign r = site.data.calc.data.projects %}{% assign rules = site.data.rules.data %}
## Time

- A project takes its own number of days.
- An officer with {{ "specialist" | ref: "crew" }} works {{ rules.specialist_percent }}% faster, so the days are divided by {{ r.expert | plus: 1 }}.
- A project started before its date runs at {{ r.early | times: 100 | round }}% speed to the end, even once the date has passed.
- With "Start early" picked, the planner still waits when waiting finishes sooner.
- What a project needs has to be finished before it can start.
- The plan starts each project the moment there is room for it. At sea you cannot, so every patrol pushes the later ones back.

Two projects at once needs the {{ "hq-influences-lvl-2" | ref: "reputation" }} purchase. When you start a campaign later in the war, some projects are finished already, and the planner leaves those out.

## Reputation

Each project costs what its page says. Starting early adds 1, and 1 more for every full 365 days before its date.

## Not included

- Projects that only open after a campaign objective.
- Projects that headquarters runs for you, when Headquarters is not on its default setting.
- Faster projects during a [holiday](/crew/holidays/).

Every project is on [Headquarters](/headquarters/).
