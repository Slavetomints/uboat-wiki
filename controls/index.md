---
title: Controls
names: [keys, hotkeys, key bindings, keyboard, shortcuts, controller, gamepad, buttons, keybinds]
description: "Every default key of UBOAT for the views, the periscope, the hydrophone, the guns, time compression and the menus."
sources: { All: [data, text] }
---
{% assign c = site.data.controls.data %}<article class="entry" markdown="1">
<h1>Controls</h1>
<div class="prose" markdown="1">
The **controls** of *UBOAT* are the keys and mouse buttons that the game listens to. These are the defaults, under the names that the game's settings use. They can be changed in the settings.

{% for g in c.groups %}
## {{ g.name }}

<table class="data"><thead><tr><th>Action</th><th>Key</th></tr></thead><tbody>{% for r in g.rows %}<tr><td>{{ r.name }}</td><td>{% if r.keys.size == 0 %}None{% endif %}{% for k in r.keys %}<kbd>{{ k | escape }}</kbd>{% unless forloop.last %} or {% endunless %}{% endfor %}</td></tr>{% endfor %}</tbody></table>
{% endfor %}

The cheat console does not open in the normal game. The page [Console]({{ '/mods/console/' | relative_url }}) explains it.

## Controls without a name

The files hold more controls that the game has no name for. They are listed under their names in the files. The buttons are those of an Xbox controller.

<table class="data"><thead><tr><th>Name</th><th>Key</th><th>Controller</th></tr></thead><tbody>{% for r in c.unnamed %}<tr><td>{{ r.name }}</td><td>{% for k in r.keys %}<kbd>{{ k | escape }}</kbd>{% unless forloop.last %} or {% endunless %}{% endfor %}</td><td>{{ r.pad | join: " or " }}</td></tr>{% endfor %}</tbody></table>

</div></article>
