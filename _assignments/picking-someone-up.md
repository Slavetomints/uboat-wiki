---
title: "Picking someone up"
data_id: "picking-someone-up"
order: 7
names: ["mission"]
---
{% assign g = site.data.walk.data.asg %}{% assign a = page.data_id | find_row: "assignments" %}Bring escaped naval officers home from the Canadian coast. Look for their light signals at night and read the password.

## How it goes

<details class="spoilers"><summary>Spoilers</summary><div>
<ul><li>Get within {{ g.pick_start_km }} km of the spot. The signals only start at night.</li>
<li>Read the whole message. After it repeats you have {{ g.pick_hunt_min }} minutes before warships start hunting you.</li>
<li>The message is a trap {{ a.trap }}% of the time. The word they flash is then not the one in your orders.</li>
<li>If it is a trap, get more than {{ g.pick_leave_km }} km away without picking anyone up. The mission still counts as completed.</li>
<li>If the word is right, leaving without them fails the mission. Four men come aboard.</li>
<li>The hunt goes on until you are home. The coast is behind you after {{ g.pick_away_km | num }} km.</li></ul></div></details>
