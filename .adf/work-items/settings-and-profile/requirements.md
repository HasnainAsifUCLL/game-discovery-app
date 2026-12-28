# Requirements: settings-and-profile

**Work item id:** `settings-and-profile`
**Source:** manual intake (no Jira connection). Written from the assignment (a settings screen to change settings and profile, and at least one native feature) and from the behaviour of the app. To be approved by the developer.

## Requirements

1. The Settings screen shows the email address and the name of the logged in user. The user can change the name. An empty name is refused with a message. The changed name is kept after a refresh or restart.
2. The user can choose the appearance: same as the phone, light or dark. The choice applies at once and is kept after a restart.
3. The user can choose the language: same as the phone, English or Dutch. The choice applies at once to all texts and is kept after a restart.
4. When "same as the phone" is chosen, the app follows the dark mode and the language of the phone (native feature: settings takeover).
5. The user can reset the settings. Appearance and language go back to "same as the phone".
6. The Settings screen is consistent with the rest of the app (components, light and dark mode) and usable with a screen reader.

## Not included here

- Logging out (belongs to `login-and-account`).
- Changing the email address or the password.
