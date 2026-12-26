---
facts:
  - { what: "The fleet leaves", game: "{{ site.data.rules.data.norway_sails | day }}", real: "The first ships sailed on 7 April 1940 and landed on 9 April", same: "no", src: [wp-weser] }
  - { what: "Task of the U-boats", game: "Escort troop ships", real: "They waited off the ports for British warships", same: "no", src: [bdu-1940-04a] }
---
Germany invaded Norway and Denmark on 9 April 1940. Nearly all U-boats took part. Their torpedoes failed so often that the command reckoned with a failure rate of half. {{ "u-47" | ref: "campaigns" }} fired at transports at anchor and hit nothing.{% src bdu-1940-04a bdu-1940-04b %} More about this is on [Torpedo duds]({{ "/how-it-works/torpedo-duds/" | relative_url }}).
