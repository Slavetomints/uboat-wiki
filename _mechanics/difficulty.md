---
title: Difficulty settings
names: [Balanced, realism, settings]
description: "What the enemy, economy and damage settings change in UBOAT, in numbers."
sources: { All: [data, code] }
---
**Difficulty** in <i>UBOAT</i> is not one choice but a set of separate settings, each with its own numbers. They are chosen when a campaign starts. The presets, such as Balanced, pick a value for each of them at once.

The tables show the numbers behind the settings for the enemy, the economy and damage. This wiki uses the middle column in its other articles, which is what Balanced uses for the enemy and for damage. The [Realism calculator](/calculators/realism/) shows what each setting adds to your realism percentage.

## Enemies

The setting {{ "ai-difficulty" | ref: "settings" }} decides how well enemy crews see, hear and aim.

{% include difficulty.html id="enemies" title="Enemies" %}

The depth charge error is how far from the boat an escort may drop its charges, so a bigger number is better for the player.

## Economy

The setting {{ "economic-difficulty" | ref: "settings" }} multiplies prices and pay.

{% include difficulty.html id="economy" title="Economy" %}

## Damage

The setting {{ "damage-difficulty" | ref: "settings" }} decides how fast water comes in through a leak.

{% include difficulty.html id="damage" title="Damage" %}

## Crew and missions

The settings for crew health, morale and missions change numbers of their own. All of them, with every value for each choice, are in the raw table [Sandbox settings](/raw-values/sandbox-settings/).

## Torpedo flaws

The setting {{ "torpedo-flaws" | ref: "settings" }} decides how often torpedoes fail. The chance for each torpedo and each choice is on [Torpedo duds](/how-it-works/torpedo-duds/).
