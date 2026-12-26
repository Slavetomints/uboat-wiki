---
title: "Status report"
data_id: "status-report"
names: ["report position and fuel", "weather report", "BdU report"]
---
{% assign ev = site.data.rules.data.events %}A **status report** is a random event in *UBOAT* in which headquarters asks the boat where it is and how much fuel it has left. In half of the cases it asks for the weather as well.

## When it happens

The boat has been at sea for more than {{ ev.days_out }} days and has not sent a message for {{ ev.report_quiet_days }} days. The skipper has to be fit, and the boat must not be [lost](/how-it-works/navigation/).

## What it pays

Reading the message writes the answer, which then waits in the {{ "radio-room" | ref: "stations" }} to be sent. It pays <span class="cash">{{ ev.report_pay }}</span> if it is sent at once, and less the longer it waits. Not answering has no penalty.

Sending can give the position of the boat away to ships with a radio direction finder. The chance is given in [Being found](/how-it-works/being-found/).
