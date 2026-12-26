---
title: Making a mod
names: [modding guide, create a mod, mod template, Unity, data sheets, manifest.json, upload mod, Harmony, scripting]
description: "How a UBOAT mod is built: the folder and its manifest, data sheets, pictures and sounds, Unity bundles, scripts and permissions, and how to upload it to the Steam Workshop."
sources: { Lead: [launcher, code], Starting a mod: [launcher], The folder: [code], The manifest: [code, launcher], Data sheets: [code], Pictures and sounds: [code], Unity projects: [launcher, template], Scripts: [code], Versions of the game: [code], Uploading: [launcher] }
---
<article class="entry" markdown="1">
<h1>Making a mod</h1>
<div class="prose" markdown="1">
A **mod** for *UBOAT* is a folder with a small text file, the manifest, and whatever the mod adds. The simplest mods are one spreadsheet or a few pictures and need no programming. Larger ones contain models made in Unity and scripts in C#.

## Starting a mod

The launcher makes the folder. Under Mods, **Create new mod** asks for a name, a description, an icon and a template.

- The template **Empty mod** makes a folder in the `Mods` folder of the [user data]({{ '/mods/' | relative_url }}#where-the-files-are) and opens it. It is enough for data sheets, pictures, sounds and scripts.
- The template **Unity mod template** also makes a project for Unity 2021.3.33f1, which is needed for models and scenes.

## The folder

<table class="data"><thead><tr><th>Name</th><th>What goes in</th></tr></thead><tbody>
<tr><td><code>Manifest.json</code></td><td>The name, version and permissions of the mod</td></tr>
<tr><td><code>Data Sheets</code></td><td>Spreadsheets in the format xlsx</td></tr>
<tr><td><code>Assets</code></td><td>Pictures and sounds</td></tr>
<tr><td><code>Bundles</code></td><td>Asset bundles made with Unity</td></tr>
<tr><td><code>Source</code></td><td>Scripts in C#</td></tr>
<tr><td><code>Preview.png</code> or <code>Preview.jpg</code></td><td>The picture on the Workshop</td></tr>
</tbody></table>

The launcher makes all of these folders except `Assets`, which has to be added by hand. All of them are optional. A mod without a manifest is not loaded.

## The manifest

<div class="scroll"><table class="data"><thead><tr><th>Field</th><th>What it means</th></tr></thead><tbody>
<tr><td><code>name</code></td><td>The name shown in the launcher and stored in saves</td></tr>
<tr><td><code>version</code></td><td>The version of the mod, as text</td></tr>
<tr><td><code>description</code></td><td>The text in the launcher. It also becomes the description on the Workshop with every upload.</td></tr>
<tr><td><code>author</code></td><td>Who made it</td></tr>
<tr><td><code>supportedGameVersions</code></td><td>A list of versions, such as <code>["2026.1"]</code>. The launcher calls the mod outdated if the current version is not in it.</td></tr>
<tr><td><code>permissions</code></td><td>A list of what the scripts may use: <code>IO</code>, <code>Net</code>, <code>Reflection</code> and <code>NativeAccess</code></td></tr>
<tr><td><code>assemblyName</code></td><td>The name of the compiled scripts. The name of the folder is used if it is empty.</td></tr>
<tr><td><code>steamFileId</code></td><td>The number of the mod on the Workshop. The launcher fills it in at the first upload.</td></tr>
</tbody></table></div>

## Data sheets

The numbers and texts of the game are in spreadsheets in `UBOAT_Data/Data Sheets` in the folder of the game. A mod changes them with a spreadsheet of the same name that has a sheet of the same name. It needs to contain only the rows that it changes or adds.

- A row in the mod replaces the whole row of the game that has the same first cell in the same group. Every column has to be filled in again, not only the changed one.
- A row with a new first cell is added.
- Rows that the mod leaves out stay as they are. A row cannot be removed this way.
- A line whose first cell begins with `/` starts a group and names the columns. It has to be there above the rows, as in the game's sheet.
- A line whose first cell begins with `//` is a comment. A line with an empty first cell is skipped.
- A file name may have an addition after a dot. `General.My mod.xlsx` counts as `General.xlsx`.

The sheets of the default travel mode, Realistic, lie over the general ones. A number that is in both has to be changed in both. All values are listed under [raw values]({{ '/raw-values/' | relative_url }}).

## Pictures and sounds

Files in `Assets` replace those of the game that have the same path, or add new ones. Pictures can be png or jpg. Sounds can be wav, ogg or aiff. Music does not need a mod of its own, since the game comes with the [Custom Music Mod]({{ '/add-ons/custom-music-mod/' | relative_url }}).

## Unity projects

The project from the template can hold several mods. The folder `Assets/Mods` holds what the subscribers will get, which is where data sheets and scripts go. The folder `Assets/Packages` holds textures, models and prefabs, which are packed into a bundle. A Unity scene needs a bundle of its own.

The path to the game has to be set under Edit, Preferences, UBOAT Modding. The menu Tools then offers these commands.

<table class="data"><thead><tr><th>Command</th><th>What it does</th></tr></thead><tbody>
<tr><td>Update Game Assemblies</td><td>Copies the code libraries of the game into the project</td></tr>
<tr><td>Remove Game Assemblies</td><td>Takes them out again</td></tr>
<tr><td>Deploy Mods</td><td>Builds the mods and puts them into the game</td></tr>
<tr><td>Deploy Mods and Launch</td><td>Does the same and starts the game</td></tr>
</tbody></table>

## Scripts

The game compiles the C# files in `Source` when it starts, and again when they change or the game is updated. One class of the mod can implement `IUserMod`, and the game calls its method `OnLoaded` after loading.

Scripts cannot use files, the network, reflection or native code unless the manifest asks for that permission, and they can never start other programs. The library Harmony, which changes code of the game while it runs, is available to mods with the permission `Reflection`. Errors are written to `output_log.txt`.

## Versions of the game

A mod can carry files for different versions of the game. They go into folders called `Version` and the name of a version, or two names with a hyphen between them for a range, such as `Version 2025.1 - 2026.1`. Each can contain its own `Data Sheets`, `Assets` and `Bundles`, which are loaded after the general ones. The names have to be written as in the list of versions in the game's sheet `General.xlsx`, Changelogs. Scripts are read only from the main folder.

## Uploading

Mods are uploaded from the launcher. It sends the folder with the name, description and `Preview` picture, and asks for a note about the changes. The picture has to be smaller than 1 MB. Files with these endings are left out: `.meta`, `.dll`, `.mdb`, `.pdb`, `.exe`, `.bat`, `.py`, `.cpp`, `.h` and `.c`. Mods therefore share their scripts as readable source code.

## Further reading

- [Modding](https://uboat.fandom.com/wiki/Modding) on the UBOAT Wiki at Fandom, which the studio named as its guide in 2019{% src g-b125 %}
- [UBOAT on the Steam Workshop](https://steamcommunity.com/app/494840/workshop/)
- [UBOAT community Discord]({{ site.discord_url }}), which has a part for modding{% src discord %}

</div></article>
