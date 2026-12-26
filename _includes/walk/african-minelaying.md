{% assign w = site.data.walk.data %}
**How it goes**

1. Take torpedoes out until every mine packet fits. A packet holds three mines, and there is one spare packet if you have room for it.
2. Warships are placed near the spot when you get within {{ w.mine_guard_km }} km, one group on easy and medium and two on hard.
3. Get within {{ w.mine_start_m }} m of the marked spot. The order to lay mines starts there.
4. Launch the mines from the torpedo tubes. Only mines within {{ w.mine_ok_km }} km of the spot count.
5. Get more than {{ w.mine_away_km }} km away. The mission counts as completed there.
