---
facts:
  - { what: "How long it works", game: "{{ site.data.rules.data.decoy_minutes }} minutes", real: "20 to 25 minutes", same: "yes", src: [wp-bold, bdu-1944-02] }
  - { what: "Date", game: "{% assign p = 'research-sonar-decoys' | find_row: 'projects' %}Research date {{ p.date | day }}", real: "First fitted in 1942", same: "no", src: [cb4051, oeg-4] }
---
German crews called the decoy Bold, after the word Kobold, a goblin. It was a can of chemicals that gave off a cloud of gas bubbles in sea water. The echo of the cloud looked like a U-boat on sonar.{% src wp-bold cb4051 %} Its weakness was that it stood still. A trained operator could hear from the pitch of the echo that it did not move.{% src cb4051 %}
