---
title: "Laconia Order"
data_id: laconia-order
real_date: 1942-09-17
lead_text: "It tells all U-boats to stop helping the survivors of ships they have sunk. The order follows the Laconia incident of September 1942, in which an American bomber attacked a U-boat that was rescuing people."
names: [Laconia, Laconia incident, U-156, Hartenstein, lifeboat, Red Cross, Annamite, Polar Bear, Eisbar]
sources: { Lead: [text, data], The message: [text], When it arrives: [data, code], Effect on lifeboats: [text, code], The Laconia rescue mission: [text, code], History: [avalon-doenitz, wikipedia-laconia], The rescue and history: [text, code, wikipedia-laconia] }
---
{% assign l = site.data.event_rules.data.laconia %}{% assign e = page.data_id | find_row: "events" %}
## Effect on lifeboats

From {{ e.date | day }} on, the text at enemy lifeboats changes. It reminds the player that the crew should no longer help survivors. The choices stay the same: survivors can still be taken on board or given supplies, and supplies still raise reputation.

## The Laconia rescue mission

The code of the game also contains a rescue mission about the incident. It takes place during the group patrol Operation Polar Bear (Eisbär), which belongs to the campaign objective Distant Operations. The data that starts this objective is not in the base game.

<details class="spoilers"><summary>Spoilers</summary><div markdown="1">

1. Soon after the group crosses the equator on its way south, U-156 reports by radio that it has sunk the *Laconia*, with Italian prisoners of war on board.
2. About two and a half hours later, headquarters orders the group to go to U-156 in map square FF7721 at high speed. {{ l.boats }} lifeboats drift around the wreckage there.
3. The boat gets room for {{ l.places }} more survivors. Sending a delegation to U-156 lets the player take survivors over from it. Of the survivors, about {{ l.rate.IT }}% are Italian, {{ l.rate.GB }}% British and {{ l.rate.PL }}% Polish.
4. The objective is complete when more than {{ l.enough }}% of the places on board are taken.
5. An hour or two later, headquarters sends the boat to square FF4485, where the French ship *Annamite* waits. A delegation hands the survivors over.
6. The boat reports to headquarters and continues south. The Laconia Order follows 6 to {{ l.delay[0] }} hours after that.

The order does not come while the rescue is still going on. The air attack is not shown in the mission. The player only reads about it in the order.

</div></details>

## History

On 12 September 1942 U-156, under Werner Hartenstein, torpedoed the British liner *Laconia* in the South Atlantic. The ship carried crew, soldiers and civilians, and about 1,800 Italian prisoners of war with Polish guards. When the crew of U-156 heard Italian voices in the water, Hartenstein began to rescue people. He asked other U-boats for help and sent a message in plain language that he would not attack any ship that came to assist, as long as he was not attacked himself.

U-506, U-507 and the Italian submarine *Cappellini* joined the rescue on 15 September. The boats took hundreds of survivors on board and towed others in lifeboats.

On 16 September an American B-24 Liberator from Ascension Island found U-156. The boat was flying a Red Cross flag and had survivors on deck and lifeboats in tow. The pilot asked his base for instructions, was told to attack, and dropped bombs and depth charges. One of them hit among the lifeboats and killed dozens of the survivors. U-156 cut the lifeboats loose and dived. French warships from West Africa later picked up most of the people who were still alive. Sources do not agree on how many survived. Recent numbers are between 976 and 1,083.

Karl Dönitz, who commanded the U-boats, then forbade his crews to rescue survivors of sunken ships. The Laconia Order was used against him at the Nuremberg trial in 1946. The tribunal did not find it proven that he had ordered the killing of survivors, but called the order ambiguous and said it deserved "the strongest censure". It found him guilty of breaking the rules of submarine warfare, and stated that his sentence was not based on those breaches.

## The rescue and history

- The text of the message comes from the war diary of the U-boat command for 16 and 17 September 1942.{% src bdu-1942-09 %} The game sends it on {{ e.date | day }}, unless the rescue mission changes the date.
- The game leaves out the order itself. The real one of 17 September forbade taking people from the water, righting lifeboats and giving out food or water.{% src harvard-d630 %}
- It also leaves out a line from the diary which says that only Italians were to be taken on board.{% src bdu-1942-09 %}
- The first message of U-156 in the mission follows the real one closely, down to the map square, the 1,500 prisoners, the 157 cubic metres of fuel and the 19 torpedoes.
- *Annamite* was a small French warship of 660 tons. The game shows it as a large freighter.
- The boats of the real Polar Bear group were taken off the rescue again by Dönitz and replaced by other boats. U-506 of Erich Würdemann, who is named in the messages of the game, did take part.
