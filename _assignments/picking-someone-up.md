---
title: "Picking someone up"
data_id: "picking-someone-up"
order: 7
names: ["mission"]
---
{% assign a = page.data_id | find_row: "assignments" %}Bring escaped naval officers home from the Canadian coast. Look for their light signals at night and read the password.

<details class="spoiler"><summary>Spoilers</summary><p>The message is a trap {{ a.trap }}% of the time. If the word they flash is not the one in your orders, leave.</p></details>
