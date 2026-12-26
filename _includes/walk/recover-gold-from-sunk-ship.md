{% assign w = site.data.walk.data %}
**Before you leave**

- Leave one slot free in the item storage for the diving suit, and room in the main storage for {{ w.gold_need }} units of gold.

**At the wreck**

- The weather is clear and calm for the whole mission.
- Surface within {{ w.dive_m }} m of the wreck, slow almost to a stop and send a diver.
- As soon as the diver is inside, three {{ "f-class" | ref: "ships" }} destroyers appear about {{ w.gold_guard_km }} km away and come for you.
- They give up {{ w.gold_leave_min }} minutes after you spot them. Until then they always know where you are.

**The dive**

1. The diver starts in the galley. Move down to the engine room.
2. Search the engine room. The captain's body has a key next to it.
3. Move to the cargo hold and search it. There is a locked compartment behind a bulkhead. The diver gets {{ w.gold_xp }} XP.
4. Pick "Open the sealed compartment." and move at least {{ w.gold_need }} units of gold to your boat.

The mission counts as completed once the gold is in your storage.
