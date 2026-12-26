{% assign w = site.data.walk.data %}
**Before you leave**

- Leave one slot free in the item storage. The diving suit goes there by itself, and you can't undock without it.

**At the wreck**

- The weather is clear and calm for the whole mission.
- When you get within {{ w.guard_km }} km, an {{ "f-class" | ref: "ships" }} destroyer and an {{ "isles" | ref: "ships" }} trawler appear on top of the wreck, and they know you are coming. They have no order to leave.
- To send a diver, surface within {{ w.dive_m }} m of the wreck and slow almost to a stop. Only an officer can go.

**The dive**

1. Pick "Enter through the escape hatch."
2. Pick "Try to open the hatch." The other side is dry, and someone is knocking. There are survivors.
3. Pick "Return and open the main hatch." It takes a few minutes.

The diver gets {{ w.diver_xp }} XP. Two wounded survivors come aboard with the Enigma machine. The mission counts as completed at that point, before you are back in port.
