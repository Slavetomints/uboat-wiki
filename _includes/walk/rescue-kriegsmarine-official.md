{% assign w = site.data.walk.data %}
**In Vigo**

- Two large freighters are in port. One is British, the other is the German one you want.
- Get within {{ w.dive_m }} m of the German ship on the surface, slow almost to a stop and send a delegation.
- Pick "Ask about Fritz Krämer." and wait for him, then pick "It's nice to meet you, please follow us."

**The way home**

- The enemy sends warships after you, one ship at a time. The first four come right after each other, and later ones take longer and longer.
- Once you have left the port area, planes come too.
- They look around the place where you were last seen. The longer you stay unseen, the less they know.
- New ones stop once you are within {{ w.vip_home_km }} km of home, or more than {{ w.vip_far_km | num }} km from Vigo.

Being detected before you pick him up fails the optional order, and the hunters come a little faster on the way home.
