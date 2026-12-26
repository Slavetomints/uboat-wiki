---
title: Ship identifier
order: 8
calc: identify
uses: [looks]
gives: Which ships match what you see through the periscope
names: [ship identification, identify ship, recognition manual, funnels, silhouette, spotter]
description: "Identify a ship in UBOAT: pick its funnels, type, length and flag to see every ship that matches, with tonnage and mast height."
sources: { How it matches: [data, art], The recognition manual: [data, code, text] }
---
## How it matches

Funnels are counted on the game's own ship models. The Bogue-class and the LST let their smoke out through the side, so they count as having none. Submarines and the smallest boats have none either.

Length, tonnage and mast height are the numbers the game uses. A flag matches when that country has the ship at any point in the war.

## The recognition manual

The manual in the periscope view shows a drawing, displacement, length and beam for every ship class. Picking a ship there while the target is locked sets it as identified, even when it is the wrong one. Ships that look alike share a page: an E-class shows up as E/F-class.

Your crew also works it out on its own while an officer keeps watching the target.
