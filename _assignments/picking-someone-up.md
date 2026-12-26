---
title: "Picking someone up"
data_id: "picking-someone-up"
order: 7
names: ["mission"]
---
{% assign g = site.data.walk.data.asg %}{% assign a = page.data_id | find_row: "assignments" %}{% assign rules = site.data.rules.data %}
**Picking someone up** is an assignment in <i>UBOAT</i> in which the boat fetches escaped German naval officers from the coast of Canada. The officers give light signals from the shore at night, and the message has to contain the password from the orders.

## Course

<details class="spoilers"><summary>Spoilers</summary><div>
<p>The signals start once the boat is within {{ g.pick_start_km }} km of the spot, and only at night. The message is in Morse code and repeats. After it has been shown in full, the boat has {{ g.pick_hunt_min }} minutes before warships begin to hunt it.</p>
<p>In {{ a.trap }}% of all cases the message is a trap, and the word in it is not the one from the orders. The boat then has to get more than {{ g.pick_leave_km }} km away without picking anybody up, and the assignment counts as completed. If the word is right, four men come on board, and leaving without them fails the assignment.</p>
<p>The hunt goes on until the boat is home. The coast counts as left behind after {{ g.pick_away_km | num }} km.</p></div></details>
