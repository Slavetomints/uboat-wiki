{% assign w = site.data.walk.data %}
**How it goes**

1. Six commandos come on board on the day of departure.
2. Two groups of warships are placed near the landing spot when you get within {{ w.team_guard_km }} km.
3. Within {{ w.team_land_km }} km you can send the team to the coast.
4. The depot blows up {{ w.team_boom_min }} minutes after they land. Every warship and air patrol within {{ w.team_heard_km }} km of you is told where you are.
5. The team is back at the coast {{ w.team_back_min }} minutes later at the earliest.
6. Pick them up within {{ w.team_hours }} hours. If you are too late the mission is cancelled.
7. Get more than {{ w.team_away_km }} km away. The mission counts as completed there.

Enemy ships and planes keep being sent while you wait, and more often after the explosion.
