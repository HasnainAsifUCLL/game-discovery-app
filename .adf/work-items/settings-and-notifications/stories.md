# Stories: settings-and-notifications

> Written by the features agent. Sources: `requirements.md`, `analysis.md`, `analysis-open-questions.md`, `.adf/architecture/architecture.md` (section 12) and ADR005, ADR006, `.adf/project-context.md`.
> Story numbers continue after the stories of `login-and-account` (Story_001 to Story_009), so a story id in the code points to one story only.
> Stories 010, 012 to 019 (except where noted) describe behaviour that is already built. Stories 011, 020, 021 and 022 need a small code change. Story_036 was added after the first test on a phone (27 Dec 2026); its number follows the stories of `discover-and-my-games` (Story_024 to Story_035).
> Existing test cases are `TC-16` to `TC-33` in `TESTPLAN.md`. New cases are added by the test agent.

## Epic 1: Profile, appearance and language

Purpose: the user manages the name and decides how the app looks and speaks, and the app can follow the phone.
Scope: name, appearance, language, following the phone, reset.
Source requirements: requirements 1 to 4 and 9.

### Story_010: Change the name

- **Epic:** Profile, appearance and language
- **Dependencies:** login-and-account Story_002
- **Description:** As a user, I want to see my email address and change my name, so that the app shows the name I like.
- **Acceptance criteria:**
  1. Given I open Settings, then I see my email address and my name.
  2. Given I change the name and press "Save name", then I see that it was saved and the new name is shown.
  3. Given I refresh or restart, then the saved name is still shown.
  4. Given an empty name or a name with only spaces, when I save, then the name field shows a message and nothing is saved.
  5. Given saving fails (for example without connection), then I see a translated message and the old name stays.
- **Test scenarios:** shows email and name (TC-16, Cypress); changes the name and keeps it after a refresh (TC-17, Cypress); empty name (TC-18, Cypress); saving fails (new, Cypress with a failing request).
- **Regression suite:** Yes.
- **Requirement:** requirement 1. Analysis: CAP-001, BR-SET-001, BR-SET-003, AF-SET-001, AF-SET-003.
- **Out of scope:** changing the email address or the password; the length limit (Story_011).

### Story_011: Limit the name to 50 characters

- **Epic:** Profile, appearance and language
- **Dependencies:** Story_010, login-and-account Story_001
- **Description:** As a user, I want to be told when my name is too long, so that the name fits on the screen.
- **Acceptance criteria:**
  1. Given a name of 50 characters or fewer, when I save it in Settings or register with it, then it is accepted.
  2. Given a name of more than 50 characters, when I save it in Settings or register with it, then the name field shows a message and nothing is saved or created.
  3. The rule is the same on the register screen and in Settings.
  4. The message appears in English or Dutch.
- **Test scenarios:** 50 characters accepted and 51 refused, in Settings and on the register screen (new, Cypress).
- **Regression suite:** Yes.
- **Requirement:** requirement 1. Analysis: DEC-003, BR-SET-002, INV-SET-001, AF-SET-002.
- **Code change:** small. One shared function in `src/utils/validation.ts` and one new text in both languages.

### Story_012: Choose the appearance

- **Epic:** Profile, appearance and language
- **Dependencies:** Story_010
- **Description:** As a user, I want to choose light, dark or the same as my phone, so that the app is comfortable to look at.
- **Acceptance criteria:**
  1. Given I choose dark mode, then the app turns dark at once without a restart.
  2. Given I choose light mode, then the app is light, even if the phone is dark.
  3. Given I refresh or restart, then my choice is still active.
- **Test scenarios:** switch to dark mode (TC-19, Cypress); dark mode is remembered (TC-20, Cypress); light mode while the phone is dark (new, manual on the phone).
- **Regression suite:** Yes.
- **Requirement:** requirement 2. Analysis: CAP-002, BR-SET-004, BR-SET-005, NFR-USE-001.

### Story_013: Choose the language

- **Epic:** Profile, appearance and language
- **Dependencies:** Story_010
- **Description:** As a user, I want to choose English or Dutch, so that I can read the app in my language.
- **Acceptance criteria:**
  1. Given I choose Dutch, then all texts change to Dutch at once without a restart.
  2. Given I choose English, then all texts are English.
  3. Given I refresh or restart, then my choice is still active.
- **Test scenarios:** switch to Dutch (TC-22, Cypress); Dutch is remembered (TC-23, Cypress); every screen shows the chosen language (new, Cypress over the three tabs).
- **Regression suite:** Yes.
- **Requirement:** requirement 3. Analysis: CAP-003, BR-SET-006, NFR-LOC-001, NFR-USE-001.
- **Out of scope:** the reminder text (Story_021).

### Story_014: Follow the phone (settings takeover)

- **Epic:** Profile, appearance and language
- **Dependencies:** Story_012, Story_013
- **Description:** As a user, I want the app to take over the dark mode and the language of my phone when I choose "same as my phone", so that I do not have to set them twice.
- **Acceptance criteria:**
  1. Given the appearance is "same as my phone", when the phone is in dark mode, then the app is dark, and when the phone is in light mode, the app is light.
  2. Given the language is "same as my phone", when the phone is Dutch, then the app is Dutch, and for any other language it is English.
  3. Given the phone changes its dark mode or language while the app is open, then the app follows (to be confirmed, see OQ-001).
- **Test scenarios:** dark mode follows the phone (TC-21, manual on the phone); language follows the phone (TC-24, manual on the phone); change on the phone while the app is open (new, manual on the phone).
- **Regression suite:** No, manual check.
- **Requirement:** requirement 4. Analysis: CAP-004, AF-SET-004, INT-SET-002, OQ-001.
- **Open questions:** OQ-001.

### Story_015: Reset the settings

- **Epic:** Profile, appearance and language
- **Dependencies:** Story_012, Story_013
- **Description:** As a user, I want to reset the settings, so that I can start again from the defaults.
- **Acceptance criteria:**
  1. Given I changed the appearance, the language and switched the reminder on, when I press "Reset settings", then appearance and language are "same as my phone" and the reminder is off.
  2. The planned reminder is cancelled.
  3. My name does not change.
- **Test scenarios:** resets the settings (TC-25, Cypress); the reminder is cancelled (new, manual on the phone).
- **Regression suite:** Yes.
- **Requirement:** requirement 9. Analysis: CAP-008, BR-SET-013.

## Epic 2: Notifications

Purpose: the app can remind the user, and the user always understands why notifications do or do not work.
Scope: daily reminder, test notification, web explanation, blocked permission.
Source requirements: requirements 5 to 8.

### Story_016: Switch the daily reminder on and off

- **Epic:** Notifications
- **Dependencies:** Story_010
- **Description:** As a user, I want a reminder every day at 18:00, so that I remember to discover new games.
- **Acceptance criteria:**
  1. Given the phone app, when I switch the reminder on, then the phone asks for permission if needed and a reminder is planned every day at 18:00.
  2. Given the reminder is on, when I switch it off, then the reminder is cancelled.
  3. Given I restart the app, then the switch shows what I chose.
- **Test scenarios:** turn on (TC-28, manual on the phone); turn off (TC-29, manual on the phone); the reminder survives a restart of the phone (new, manual, OQ-002).
- **Regression suite:** No, manual check.
- **Requirement:** requirement 5. Analysis: CAP-005, BR-SET-008, BR-SET-009, OQ-002.
- **Out of scope:** choosing the time of the reminder.

### Story_017: Send a test notification

- **Epic:** Notifications
- **Dependencies:** Story_016
- **Description:** As a user, I want to send a test notification, so that I can see right away what it looks like.
- **Acceptance criteria:**
  1. Given the phone app, when I press "Send test notification", then I am told it was sent and the notification appears after about 5 seconds.
  2. The test does not change the reminder.
- **Test scenarios:** send a test notification (TC-27, manual on the phone).
- **Regression suite:** No, manual check.
- **Requirement:** requirement 6. Analysis: CAP-006, BR-SET-011.

### Story_018: Explain notifications on the web

- **Epic:** Notifications
- **Dependencies:** Story_010
- **Description:** As a user of the web version, I want to be told that notifications only work in the phone app, so that I am not confused by missing controls.
- **Acceptance criteria:**
  1. Given the web version, when I open Settings, then the notification card shows an explanation and no reminder switch or test button.
- **Test scenarios:** notifications card on web (TC-26, Cypress).
- **Regression suite:** Yes.
- **Requirement:** requirement 8. Analysis: AF-SET-006, NFR-PLT-001.

### Story_019: Tell the user when notifications are blocked

- **Epic:** Notifications
- **Dependencies:** Story_016, Story_017
- **Description:** As a user, I want to be told when notifications are blocked and how to fix it, so that I can allow them.
- **Acceptance criteria:**
  1. Given the permission is denied, when I switch the reminder on or send a test, then I see a message that notifications are blocked and a button to open the settings of the phone.
  2. The reminder stays off and no test notification is sent.
  3. The message appears in English or Dutch.
- **Test scenarios:** notifications are blocked (TC-30, manual on the phone).
- **Regression suite:** No, manual check.
- **Requirement:** requirement 7. Analysis: CAP-007, AF-SET-005, AF-SET-007.

### Story_020: Check the permission when Settings opens

- **Epic:** Notifications
- **Dependencies:** Story_016, Story_019
- **Description:** As a user, I want the reminder switch to show the truth, so that I know whether I will get a reminder.
- **Acceptance criteria:**
  1. Given the reminder is on and I withdraw the permission in the phone settings, when I open the Settings screen, then the reminder is switched off and cancelled, and I see the blocked message.
  2. Given the permission is still granted, then nothing changes.
  3. On the web nothing is checked.
- **Test scenarios:** withdraw the permission, then open Settings (new, manual on the phone); permission still granted (new, manual).
- **Regression suite:** No, manual check.
- **Requirement:** requirement 7. Analysis: DEC-002, BR-SET-012, INV-SET-003.
- **Code change:** small. A new function in the notification service and a check when the screen opens.

### Story_021: Plan the reminder again when the language changes

- **Epic:** Notifications
- **Dependencies:** Story_013, Story_016
- **Description:** As a user, I want the reminder to speak my language, so that I can read it.
- **Acceptance criteria:**
  1. Given the reminder is on, when I change the language, then the reminder is planned again with the title and text in the new language.
  2. Given the reminder is off, when I change the language, then nothing is planned.
- **Test scenarios:** reminder on, change the language, check a test of the planned text (new, manual on the phone).
- **Regression suite:** No, manual check.
- **Requirement:** requirements 3 and 5. Analysis: DEC-001, BR-SET-007.
- **Code change:** small.

### Story_022: Cancel only the reminder

- **Epic:** Notifications
- **Dependencies:** Story_016, Story_017
- **Description:** As a user, I want switching the reminder off to leave other notifications alone, so that a test notification still arrives.
- **Acceptance criteria:**
  1. Given a test notification is planned, when I switch the reminder on or off, then the test notification still appears.
  2. Given the reminder is switched off, then only the reminder is cancelled.
- **Test scenarios:** press "Send test notification" and switch the reminder off within 5 seconds (new, manual on the phone).
- **Regression suite:** No, manual check.
- **Requirement:** requirement 5. Analysis: DEC-005, BR-SET-010, INV-SET-004.
- **Code change:** small. The reminder gets a fixed identifier.

### Story_036: Plan the reminder again when the app starts

- **Epic:** Notifications
- **Dependencies:** Story_016, Story_022
- **Description:** As a user, I want my daily reminder to keep working, even when the phone has dropped it, so that I do not miss it.
- **Acceptance criteria:**
  1. Given the reminder is on and the permission is granted, when the app starts, then the reminder is planned again for 18:00 in the language in use, and replaces the existing one (there is still only one).
  2. Given the reminder is off, or the permission is not granted, when the app starts, then nothing is planned and the user is not asked for permission.
  3. Given planning fails, then the user sees nothing and the app starts as usual.
- **Test scenarios:** restart the app with the reminder on and see the reminder the next day (new, manual on the phone, TC-64).
- **Regression suite:** No, manual check.
- **Requirement:** requirement 11. Analysis: DEC-006, INV-SET-004, BR-SET-008.
- **Code change:** small. One effect in `app/_layout.tsx`.
- **Out of scope:** a reminder that comes back after a restart when the app is never opened again (this depends on the phone: Autostart on Xiaomi).

## Epic 3: Quality of the Settings screen

Purpose: the screen looks like the rest of the app and everyone can use it.
Scope: look and screen reader.
Source requirements: requirement 10.

### Story_023: Consistent look and usable with a screen reader

- **Epic:** Quality of the Settings screen
- **Dependencies:** Story_010, Story_012, Story_013, Story_016
- **Description:** As a user, I want the Settings screen to look like the other screens and be read out clearly, so that it is easy to use for everyone.
- **Acceptance criteria:**
  1. The screen uses the base components and the same colours, spacing and shapes as the other screens, in light and in dark mode.
  2. Every option, switch and button has a label a screen reader reads.
  3. Messages that appear (saved, test sent, blocked) are announced.
  4. Text and error colours have enough contrast in both modes.
- **Test scenarios:** consistent look in light and dark mode (TC-33, manual); the Settings screen with TalkBack (new, manual on the phone).
- **Regression suite:** No, manual check.
- **Requirement:** requirement 10. Analysis: NFR-ACC-001, NFR-ACC-002, NFR-USE-002.
- **Code change:** small if the TalkBack check finds a gap, for example a message that is not announced.
