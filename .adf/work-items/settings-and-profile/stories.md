# Stories: settings-and-profile

> Sources: `requirements.md`, `analysis.md`, `analysis-open-questions.md`, `.adf/architecture/architecture.md` (section 12) and ADR005, `.adf/project-context.md`.
> Story numbers continue after the stories of `login-and-account` (Story_001 to Story_009), so a story id in the code points to one story only.
> Stories 010 and 012 to 015 describe behaviour that is already built. Story_011 needed a small code change.
> Story numbers that are not in this file belong to other work items or were not used; numbers are never given to another story. Existing test cases are `TC-16` to `TC-25`, `TC-26` and `TC-28` in `TESTPLAN.md`. New cases are added by the test agent.

## Epic 1: Profile, appearance and language

Purpose: the user manages the name and decides how the app looks and speaks, and the app can follow the phone.
Scope: name, appearance, language, following the phone, reset.
Source requirements: requirements 1 to 5.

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
- **Requirement:** requirement 1. Analysis: DEC-001, BR-SET-002, INV-SET-001, AF-SET-002.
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
- **Requirement:** requirement 4. Analysis: CAP-004, AF-SET-004, INT-SET-001, OQ-001.
- **Open questions:** OQ-001.

### Story_015: Reset the settings

- **Epic:** Profile, appearance and language
- **Dependencies:** Story_012, Story_013
- **Description:** As a user, I want to reset the settings, so that I can start again from the defaults.
- **Acceptance criteria:**
  1. Given I changed the appearance and the language, when I press "Reset settings", then appearance and language are "same as my phone".
  2. My name does not change.
- **Test scenarios:** resets the settings (TC-25, Cypress).
- **Regression suite:** Yes.
- **Requirement:** requirement 5. Analysis: CAP-005, BR-SET-007.

## Epic 2: Quality of the Settings screen

Purpose: the screen looks like the rest of the app and everyone can use it.
Scope: look and screen reader.
Source requirements: requirement 6.

### Story_016: Consistent look and usable with a screen reader

- **Epic:** Quality of the Settings screen
- **Dependencies:** Story_010, Story_012, Story_013
- **Description:** As a user, I want the Settings screen to look like the other screens and be read out clearly, so that it is easy to use for everyone.
- **Acceptance criteria:**
  1. The screen uses the base components and the same colours, spacing and shapes as the other screens, in light and in dark mode.
  2. Every option, switch and button has a label a screen reader reads.
  3. Messages that appear (saved, errors) are announced.
  4. Text and error colours have enough contrast in both modes.
- **Test scenarios:** consistent look in light and dark mode (TC-28, manual); the Settings screen with TalkBack (new, manual on the phone).
- **Regression suite:** No, manual check.
- **Requirement:** requirement 6. Analysis: NFR-ACC-001, NFR-ACC-002, NFR-USE-002.
- **Code change:** small if the TalkBack check finds a gap, for example a message that is not announced.
