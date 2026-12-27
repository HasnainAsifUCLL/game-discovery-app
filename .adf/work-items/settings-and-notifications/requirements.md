# Requirements: settings-and-notifications

**Work item id:** `settings-and-notifications`
**Source:** manual intake (no Jira connection). Written from the assignment (a settings screen to change settings and profile, and at least one native feature) and from the behaviour of the app. To be approved by the developer.

## Requirements

1. The Settings screen shows the email address and the name of the logged in user. The user can change the name. An empty name is refused with a message. The changed name is kept after a refresh or restart.
2. The user can choose the appearance: same as the phone, light or dark. The choice applies at once and is kept after a restart.
3. The user can choose the language: same as the phone, English or Dutch. The choice applies at once to all texts and is kept after a restart.
4. When "same as the phone" is chosen, the app follows the dark mode and the language of the phone (native feature: settings takeover).
5. The user can switch a daily reminder on and off. Switching it on asks for permission to show notifications (phone) and plans a notification every day at 18:00. Switching it off cancels it.
6. The user can send a test notification, which arrives after about 5 seconds (native feature: notifications).
7. When the permission for notifications is denied, the user sees a message and can open the settings of the phone. The reminder stays off.
8. In the web version, where notifications are not available, the user sees an explanation instead of the notification controls.
9. The user can reset the settings. Appearance and language go back to "same as the phone", the reminder is switched off and cancelled.
10. The Settings screen is consistent with the rest of the app (components, light and dark mode) and usable with a screen reader.
11. When the daily reminder is on, the app plans it again each time the app starts, so a reminder that the phone dropped (for example after a restart) comes back. This never asks for permission. (Added after the first test on a phone, 27 Dec 2026.)

## Not included here

- Logging out (belongs to `login-and-account`).
- Changing the email address or the password.
