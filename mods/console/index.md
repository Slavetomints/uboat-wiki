---
title: Console
names: [cheats, cheat console, developer console, console commands, dev console, god mode, Budget command, enable console]
description: "Every command of the cheat console of UBOAT, how to turn it on, and why it ends achievements for the campaign."
sources: { All: [code], Lead: [code, data, text], Turning it on: [code, data, ws-hub], Achievements: [text, code], Scenes: [code] }
---
{% assign c = site.data.console.data %}<article class="entry" markdown="1">
<h1>Console</h1>
<div class="prose wide" markdown="1">
The **console** is a window in *UBOAT* for typing commands. It has {{ c.count }} of them. Some help the player, such as adding money or changing the weather, and many were made by the studio for testing. It is turned off in the normal game, and opening it takes a mod.

## Turning it on

The key for the console is listed in the settings as "Toggle cheat console" and is <kbd>&#96;</kbd> by default, to the left of the 1 on a US keyboard. It does nothing until the setting `Enable Developer Console` in the data sheet `General.xlsx`, Settings, is changed to `True`. Mods on the Steam Workshop do this, among them [UBOAT Console for 2026.1](https://steamcommunity.com/sharedfiles/filedetails/?id=3257022304). The page [Making a mod]({{ '/mods/making/' | relative_url }}#data-sheets) describes how a mod changes a row.

The game stands still while the console is open. The arrow keys bring back the last ten commands.

## Achievements

The first command in a campaign is not carried out. It brings up a question, and the command has to be entered again once that is confirmed. From then on the campaign cannot earn [achievements]({{ '/achievements/' | relative_url }}). This is stored in the save and cannot be undone. Other campaigns are not affected.

## Writing commands

Commands are written with the same capital letters as here. A name with spaces goes in quotation marks, as in `Rebase "La Rochelle"`. Words in square brackets can be left out. Names of ships, equipment and projects are the English ones from the game's files.

Where a command has a target, it is the selected ship. If nothing is selected, it is the boat itself.

{% for g in c.groups %}
## {{ g.name }}

<div class="scroll"><table class="data"><thead><tr><th>Command</th><th>What it does</th></tr></thead><tbody>{% for x in g.commands %}<tr><td><code>{{ x.name }}{% if x.usage != "" %} {{ x.usage }}{% endif %}</code></td><td>{{ x.text }}</td></tr>{% endfor %}</tbody></table></div>
{% endfor %}

## Scenes

These are the names for the command `Scenario`. They are written in quotation marks.

<div class="scroll"><table class="data"><thead><tr><th>Name</th><th>What happens</th></tr></thead><tbody>{% for x in c.scenarios %}<tr><td>{{ x.name }}</td><td>{{ x.text }}</td></tr>{% endfor %}</tbody></table></div>

</div></article>
