---
title: Wounds and illness
names: [health, bleeding, first aid, medkit, injury, hospital, death, broken leg]
description: "Wounds in UBOAT: how long a wounded crew member can wait for help, how treatment works and when an injury needs a hospital."
sources: { Lead: [text, data], Bleeding: [data, code, sums], First aid: [data, code], Treatment: [data, code, sums], Serious injuries: [data, code, text], Illness: [data, code] }
---
{% assign w = site.data.crew_care.data %}{% assign rules = site.data.rules.data %}
**Wounds** put a crew member out of action until somebody treats them. They come from explosions, gunfire, fights and flooding. Someone who gets no help in time dies.

## Bleeding

A crew member whose health falls to zero lies on the floor and bleeds. They die after {{ w.bleed }} seconds without help, a little over 4 minutes, and the game stops time compression when it happens. The time left is shown on the portrait. The {{ "tough" | ref: "crew" }} skill gives an officer more health to begin with.

Officers have more health on higher [levels](/how-it-works/experience/), so they are wounded less easily.

## First aid

First aid stops the bleeding and takes one {{ "medkit" | ref: "supplies" }}. The wounded person has to be out of the water, and someone who lies in a flooded room has to be carried away first.

- Radiomen give first aid {{ rules.medkit_radioman }} times as fast as others.
- {{ "medical-training" | ref: "crew" }} makes it {{ rules.medkit_trained | num }} times as fast.
- The helper gets {% assign x = w.xp | where: "what", "Stopping a bleeding" | first %}{{ x.xp }} XP and points towards the {{ "iron-cross-2nd-class" | ref: "medals", "Iron Cross" }}.

## Treatment

After first aid the wounded person stays in bed and recovers. It takes up to {{ w.heal }} seconds, less if help came early. If the bed is flooded during this time, the bleeding starts again.

## Serious injuries

{{ w.serious }}% of all wounds of officers and sailors turn out to be serious: a broken leg, a broken arm or broken ribs. The person cannot work for the rest of the voyage and goes to a hospital on land. The skipper never gets a serious injury. There are also never more than three of them on a boat at once, and never more than two among the officers.

## Illness

Illness is treated like a wound, with a medkit and a stay in bed. It does not get worse by itself on any difficulty, because the game always uses the lowest of the three values in its files, which is zero.
