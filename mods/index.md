---
title: Mods
names: [modding, mod, Steam Workshop, install mods, load order, modlist, outdated mod, clear cache, "Data Sheets folder", mod folder]
description: "How mods work in UBOAT: how to install and turn them on, what happens to saves and achievements, and what to do when a mod breaks."
sources: { Lead: [code, ws-hub], Installing a mod: [launcher, code], Warnings in the launcher: [launcher], Order: [code], Saves: [code, text], Achievements and bug reports: [code, text], When a mod does not work: [code, launcher], Where the files are: [code, launcher] }
---
<article class="entry" markdown="1">
<h1>Mods</h1>
<div class="prose" markdown="1">
A **mod** is a change to *UBOAT* made by a player. Mods add ships, uniforms, sounds, tools and rules, or change the numbers of the game. The studio built the game to be modded and opened the Steam Workshop for it in December 2019.{% src g-b125 %} Mods are turned on and off in the launcher, and none are on unless the player chooses them.

{% include tiles.html items=site.data.mod_tiles %}

## Installing a mod

Mods on the Steam Workshop are installed by subscribing to them. Steam downloads them, and they appear in the launcher under Mods.{% src ws-hub %} A mod from another site is a folder that goes into the `Mods` folder of the game's user data. The folder may have to be made first.

A new mod is off. It is turned on by selecting it in the launcher and pressing the switch, and the launcher stores the choice at once. Some mods need others. Their pages on the Workshop list them, and the launcher does not check for them.

## Warnings in the launcher

A mod can contain **scripts**, which are programs that run inside the game. The launcher asks for confirmation before it turns on such a mod. It asks again if an update of the mod wants more permissions than before. Scripts have no access to the areas below unless the mod asks for it.

<table class="data"><thead><tr><th>Permission</th><th>What it allows</th></tr></thead><tbody>
<tr><td>Storage access</td><td>Reading and writing files on the computer</td></tr>
<tr><td>Network</td><td>Connections to the internet</td></tr>
<tr><td>Advanced scripting</td><td>Changing the inner workings of the game</td></tr>
<tr><td>Native access</td><td>Calling code outside the game</td></tr>
</tbody></table>

The word **outdated** means that the author has not marked the mod for the current version of the game. The launcher compares only this mark and does not test the mod, so an outdated mod may work and a mod without the word may not. A mod marked for a version such as 2026.1 also counts as current for the patches of that version. If an outdated mod is on, the launcher asks before it starts the game.

## Order

When two mods change the same thing, the one that is loaded last wins. In a data sheet this goes row by row, so two mods can change the same sheet as long as they do not touch the same row.

The game loads its own files first, then the mods in the `Mods` folder, then those from the Workshop in the order in which Steam lists them. The launcher lets the player drag mods into another order and stores it, but the game reads that list only to learn which mods are on. Some authors ask for a certain place in the list all the same.

## Saves

Every save stores which mods were on. If the mods are different when it is loaded, the game shows both lists and warns that this "may lead to unpredictable issues". The save can still be loaded.

Whether a mod can join a running campaign depends on the mod. Many change numbers that are read when a campaign begins, and their authors ask for a new one. A mod that adds things to the save, such as new actions or items, can keep it from loading once the mod is gone.

## Achievements and bug reports

Mods do not stop [achievements]({{ '/achievements/' | relative_url }}). The [console]({{ '/mods/console/' | relative_url }}) does, for the whole campaign in which it is used.

The bug report tool shows a warning if mods are on. The studio asks players to turn them off before they report a bug, as it may not be able to help otherwise.

## When a mod does not work

The game keeps copies of what it has read from mods. After an update of a mod, an old copy can remain in use. The copies are in three folders of the user data, and the game makes them again if they are deleted while it is closed.

<table class="data"><thead><tr><th>Folder</th><th>What it holds</th></tr></thead><tbody>
<tr><td><code>Data Sheets</code></td><td>Numbers and texts from data sheets</td></tr>
<tr><td><code>Temp</code></td><td>Compiled scripts of mods</td></tr>
<tr><td><code>Cache</code></td><td>Prepared pictures and models{% src ws-hub %}</td></tr>
</tbody></table>

The folder of the game itself also has a folder called `Data Sheets`. That one holds the game's own numbers and has to stay.

Errors of mods are written to `output_log.txt` in the user data. If the game does not start, all mods can be turned off in the launcher and turned on again one at a time.

## Where the files are

On Windows the user data is in `%USERPROFILE%\AppData\LocalLow\Deep Water Studio\UBOAT`. On Linux with Proton it is in the Steam library, in `steamapps/compatdata/494840/pfx/drive_c/users/steamuser/AppData/LocalLow/Deep Water Studio/UBOAT`.

<table class="data"><thead><tr><th>Name</th><th>What it holds</th></tr></thead><tbody>
<tr><td><code>Mods</code></td><td>Mods that are not from the Workshop</td></tr>
<tr><td><code>modlist.txt</code></td><td>The mods that are on, one in each line. Mods from the Workshop are written as <code>steam:</code> and their number.</td></tr>
<tr><td><code>Saves</code></td><td>The saves</td></tr>
<tr><td><code>output_log.txt</code></td><td>The log of the last start of the game</td></tr>
</tbody></table>

Mods from the Workshop are in the Steam library, in `steamapps/workshop/content/494840`. A mod can also be loaded for one start with the launch option `-loadMod:` followed by its folder name or its line in `modlist.txt`.

## What the studio has changed for mods

<div class="scroll"><table class="data"><thead><tr><th>Date</th><th>Announcement</th><th>What changed</th></tr></thead><tbody>{% for n in site.data.mod_news.data %}<tr><td>{{ n.date | day }}</td><td><a href="{{ n.link }}">{{ n.title | escape }}</a></td><td>{{ n.text }}</td></tr>{% endfor %}</tbody></table></div>

</div></article>
