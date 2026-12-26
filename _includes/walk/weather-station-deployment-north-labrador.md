{% assign w = site.data.walk.data %}
**Before you leave**

- Leave room in the main storage. The weather station goes there by itself, and you can't undock without it.

**On the coast**

1. Get within {{ w.weather_near_km }} km of the landing spot and send a team.
2. Pick "Scout the area."
3. Pick "Start building the weather station." Three {{ "wickes-class" | ref: "ships" }} destroyers are sent out once the scouting is done. They know where you are for the first {{ w.weather_known_min }} minutes.
4. The station is tested over the radio. The team gets {{ w.weather_xp }} XP.
5. Pick "Retreat to ship." You must be on the surface within {{ w.weather_return_km }} km of the landing spot.

You can dive while the team works. The mission counts as completed when the test signal comes in, but your team is still on land then.
