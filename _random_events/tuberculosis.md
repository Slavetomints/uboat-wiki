---
title: "Tuberculosis"
data_id: "tuberculosis"
names: ["TB", "sick sailor", "sanatorium", "hospital"]
---
{% assign ev = site.data.rules.data.events %}**Tuberculosis** is a random event in *UBOAT* in which a member of the crew falls ill and cannot work for the rest of the patrol. In {{ ev.tb_officer_percent }}% of cases it is an officer, and otherwise a sailor. The skipper never gets it.

## What happens

The sick crew member lies in a bunk with an exclamation mark. An officer goes to look at them, and the only choice is to accept what they find. The crew gets {{ ev.tb_xp }} XP.

The illness cannot be cured on board. In port the crew member is taken to a sanatorium for {{ ev.tb_days[0] }} to {{ ev.tb_days[1] }} days. The game does not show how long it will take. They always survive and can come back to the crew afterwards.

## When it happens

The skipper has to be fit, and a lower bunk has to be free. The event only starts while the player looks at the map or at the cutaway view of the boat from far enough away.
