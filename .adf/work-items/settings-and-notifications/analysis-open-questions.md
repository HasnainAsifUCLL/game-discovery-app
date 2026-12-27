# Open questions: settings-and-notifications

| ID | Question | Status | Answer | Owner |
| --- | --- | --- | --- | --- |
| OQ-001 | Does the app follow a change of the dark mode or language of the phone while it is open, when the choice is "same as the phone"? | RESOLVED | Yes, at once, without a restart. Tried on a phone on 27 Dec 2026 for the dark mode and for the language (TC-21, TC-24). | Developer |
| OQ-002 | Does the daily reminder keep appearing after the phone has been restarted? | PARTLY ANSWERED | On a Xiaomi phone the reminder did not appear at 18:00 after the phone had been restarted. The likely reason is that Xiaomi only restores planned notifications after a restart when the app has the Autostart right and no battery restriction. Mitigation: the app plans the reminder again each time it starts (Story_036). To be tried again without a restart. | Developer |
