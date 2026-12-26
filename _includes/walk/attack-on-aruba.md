{% assign w = site.data.walk.data %}
**How it goes**

1. Go to the port of Aruba.
2. Destroy {{ w.oil_tanks }} oil tanks.
3. The last tank sets off the alarm. One {{ "isles" | ref: "ships" }} trawler and two {{ "sims-class" | ref: "ships" }} destroyers come from the north. Another trawler and two {{ "mtb" | ref: "ships", "motor torpedo boats" }} come from the east. They know where you are for {{ w.oil_known_min }} minutes.
4. Get more than {{ w.oil_away_km }} km from the port. The mission counts as completed there.
