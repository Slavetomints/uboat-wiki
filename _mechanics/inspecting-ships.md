---
title: Inspecting ships
names: [ship inspection, boarding, prize rules, neutral ships, false flag, contraband, smugglers, evacuation, boarding party, diplomatic incident]
description: "Stopping and searching neutral ships in UBOAT: how to start an inspection, what proves that a ship helps the enemy, false flags, and the reward or penalty for sinking it."
sources: { Lead: [text, data, code], What makes a ship a valid target: [code, sums], Starting an inspection: [data, code, text], The papers: [data, code, text], Questioning the captain: [data, code, text], Searching the hold: [data, code, text], Sinking the ship: [data, code, text], Reward and penalty: [code, sums], False flags: [data, code] }
---
{% assign d = site.data.inspection.data %}{% assign rules = site.data.rules.data %}
An **inspection** is a visit to a merchant ship that sails alone under a neutral flag. The boat stops next to it and sends over a boarding team, which reads its papers, questions the captain and searches the cargo. The aim is to find out whether the ship trades with the enemy. Sinking one that does pays budget, and sinking one that does not is a diplomatic incident.

## What makes a ship a valid target

The game decides this from what the ship really is, not from what the player has found out. A merchant ship counts as a valid target if one of these is true:

- It belongs to an enemy country, whatever flag it flies.
- It is on its way to an enemy port.
- It sails in an enemy convoy, or did so before it was separated.

The inspection only makes the answer visible. A valid ship that is sunk without one gives the same reward, and a neutral ship on neutral business gives the same penalty after one.

## Starting an inspection

Inspections are possible while the United Kingdom is at war with Germany. The option appears on freighters and tankers that sail alone, under these conditions:

- The boat is on the surface, within {{ d.metres }} m of the ship and slower than {{ d.kmh }} km/h.
- The ship is not on fire or sunk, and has not been alarmed by an earlier signal.

There are two choices. A **delegation** can be sent to the ship, whose engines then stop. The other is to signal that the ship will be sunk, so that its crew can leave first. In {{ d.leaves }}% of cases the crew goes to the boats. The others are alarmed, start to zigzag and know about the U-boat. Ships under an enemy flag offer only the signal.

The game warns that the delegation runs a risk. Texts for an attack by soldiers in the hold exist in the files, but nothing in this build starts it, and no event of an inspection wounds anyone.

## The papers

The captain shows the papers when asked. A ship that trades openly with an enemy port says so in them, and that settles the matter. If the papers name a neutral port, they can be true or false.

The captain speaks German, English, Spanish or Portuguese, depending on the flag. If nobody in the team knows the language, the papers cannot be read. {{ "linguist" | ref: "crew" }} covers all of them.

## Questioning the captain

A captain with something to hide can be made to admit it. Each question can be asked once for each ship. On an honest ship every one of them fails.

<div class="scroll"><table class="data"><thead><tr><th>Question</th><th>Needs</th><th>When it works</th></tr></thead><tbody>
<tr><td>Put pressure on the captain</td><td>Nothing</td><td>{{ rules.persuade.Normal }}% of the time, {{ rules.persuade.Armed }}% with an armed team or with {{ "leader-personal-skills" | ref: "crew" }}, {{ rules.persuade.Armed_PersonalSkills }}% with both</td></tr>
<tr><td>The course does not lead to that port</td><td>{{ "navigator" | ref: "crew" }}</td><td>Always, if the ship is heading well away from the port in its papers</td></tr>
<tr><td>That port does not import such cargo</td><td>{{ "merchant" | ref: "crew" }}</td><td>Never in this build. The mark that would make the captain give in is not set anywhere</td></tr>
<tr><td>Why is there tea in the hold</td><td>Hidden tea found in the search</td><td>{{ d.tea_truth }}% of the time</td></tr></tbody></table></div>

The heading of the ship can be compared with the port in the papers on the map. The navigator's question works when the angle between the two is larger than about 75 degrees.

## Searching the hold

The team can search the cargo hold of a freighter, but not of a tanker. Everyone in the team gets {{ d.search_xp }} XP for it. These finds are possible:

- **Ammunition.** On a ship that sails for the enemy it proves the case. Neutral countries ship it too, and then it proves nothing.
- **Hidden tea.** {{ d.hidden_tea }}% of the ships that carry tea to the enemy hide it under other goods. The find is no proof in itself, but it allows the question above.
- **Suspicious documents.** {{ d.papers }}% of the other ships bound for a British port have them, and they prove the case.
- **Nothing.** The ship can still be a valid target.

After the search the team can look through the cargo and take goods from it. Searches also count for the campaign objective {{ "southern-routes" | ref: "objectives" }}.

## Sinking the ship

The captain can be ordered to evacuate the ship at any time during the visit, with or without proof. An empty ship can be boarded again. From the engine room, the team can plant {{ "explosives" | ref: "supplies" }}, or sink the ship without any if an officer has the {{ "pyrotechnic" | ref: "crew" }} skill. Torpedoes and the deck gun work as on any other ship.

## Reward and penalty

These amounts come on top of what a ship of its class pays for being sunk.

<div class="scroll"><table class="data"><thead><tr><th>Cargo</th><th class="n">Valid target</th><th class="n">Valid, under a false flag</th><th class="n">Neutral ship</th></tr></thead><tbody>
{% for p in d.pay %}<tr><td>{{ p.cargo }}</td><td class="n">+{{ p.valid | num }} budget</td><td class="n">+{{ p.false_flag | num }} budget</td><td class="n">{{ p.neutral | num }} budget, {{ p.reputation | num }} reputation</td></tr>
{% endfor %}</tbody></table></div>

A neutral ship also puts the sinking in the newspapers as a diplomatic incident.

## False flags

On the routes below, some enemy ships that sail alone fly the flag of Spain, Portugal, Argentina or Switzerland. The game shows the false flag everywhere until the ship is sunk. Ships on these routes always name a neutral port in their papers, whatever their flag.

<div class="scroll"><table class="data"><thead><tr><th>From</th><th>Real destination</th><th>First</th><th>Last</th><th class="n">False flag</th><th>Port in the papers</th></tr></thead><tbody>
{% for x in d.routes %}<tr><td>{{ x.start | ref: "ports" }}</td><td>{{ x.to | ref: "ports" }}</td><td>{{ x.opens | day }}</td><td>{% if x.closes %}{{ x.closes | day }}{% else %}End of the war{% endif %}</td><td class="n">{{ x.chance }}%</td><td>{% for s in x.says %}{{ s | ref: "ports" }}{% unless forloop.last %}, {% endunless %}{% endfor %}</td></tr>
{% endfor %}</tbody></table></div>

Halifax appears more than once because its ships take different courses. German supply ships that wait for U-boats at sea fly false flags as well, and the game marks them as known.
