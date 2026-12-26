# Stories: login-and-account

> Written by the features agent. Sources: `requirements.md`, `analysis.md`, `analysis-open-questions.md`, `.adf/architecture/architecture.md`, `.adf/project-context.md`.
> Stories 001 to 005, 008 and 009 describe behaviour that is already built. Stories 006 and 007 need a small code change.
> Existing test cases are `TC-01` to `TC-08` in `TESTPLAN.md`. New cases are added by the test agent.

## Epic 1: Access to the app

Purpose: a person can create an account, log in, stay logged in and log out, and the app screens are closed to people who are not logged in.
Scope: register, log in, restore session, log out, protect screens.
Source requirements: requirements 1 to 6.

### Story_001: Create an account

- **Epic:** Access to the app
- **Dependencies:** None
- **Description:** As a visitor, I want to create an account with my name, email address and password, so that I can use the app.
- **Acceptance criteria:**
  1. Given the register screen, when I enter a name, a valid email address and a password of at least 6 characters and confirm, then my account is created and I see the Discover screen.
  2. Given an empty name or a name with only spaces, when I confirm, then the name field shows a message and no account is created.
  3. Given a password shorter than 6 characters, when I confirm, then the password field shows a message and no account is created.
  4. Given an email address that is already registered, when I confirm, then I am told it is already in use and no account is created.
  5. Given no connection, when I confirm, then I am told there is no connection and no account is created.
  6. All messages appear in the chosen language, English or Dutch.
- **Test scenarios:** normal registration (TC-05, Cypress); password too short (TC-06, Cypress); empty name (new, Cypress); email already registered (new, Cypress); no connection (new, manual on the phone, flight mode).
- **Regression suite:** Yes.
- **Requirement:** requirements 1 and 3. Analysis: CAP-001, BR-AUTH-001, BR-AUTH-003, BR-AUTH-004, AF-AUTH-001 to AF-AUTH-003.
- **Out of scope:** the stricter email check (Story_006), email confirmation, forgot password.

### Story_002: Log in

- **Epic:** Access to the app
- **Dependencies:** Story_001
- **Description:** As a user with an account, I want to log in with my email address and password, so that I can enter the app.
- **Acceptance criteria:**
  1. Given the login screen, when I enter a correct email address and password and confirm, then I see the Discover screen.
  2. Given a wrong email address or password, when I confirm, then I see one message that the combination is wrong, and I stay on the login screen.
  3. Given an empty email address or password, when I confirm, then the fields show messages.
  4. Given no connection, when I confirm, then I am told there is no connection and I stay on the login screen.
  5. All messages appear in the chosen language, English or Dutch.
- **Test scenarios:** log in with the test account (TC-04, Cypress); wrong password (TC-02, Cypress); empty form (TC-03, Cypress); no connection (new, manual on the phone).
- **Regression suite:** Yes.
- **Requirement:** requirements 2 and 3. Analysis: CAP-002, BR-AUTH-005, AF-AUTH-004 to AF-AUTH-006.
- **Out of scope:** forgot password, other login providers.

### Story_003: Stay logged in after a restart

- **Epic:** Access to the app
- **Dependencies:** Story_002
- **Description:** As a user, I want to stay logged in when I close and reopen the app, so that I do not have to log in every time.
- **Acceptance criteria:**
  1. Given I logged in and did not log out, when I close and reopen the app, then I see the Discover screen without logging in again.
  2. Given the app starts, then a loading indicator is shown until it is known whether I am logged in.
  3. Given a stored session that cannot be restored, when the app starts, then I see the login screen with a message that my session expired.
  4. Given I logged out, when I reopen the app, then I see the login screen.
- **Test scenarios:** restart while logged in (TC-08, manual on the phone); restart after logging out (new, manual); session cannot be restored (new, manual or noted as not testable); restart without connection while logged in (manual on the phone, answers OQ-001).
- **Regression suite:** Yes.
- **Requirement:** requirement 4. Analysis: CAP-003, BR-AUTH-007, AF-AUTH-007, AF-AUTH-008, NFR-SEC-001.
- **Out of scope:** a fixed session duration.
- **Open questions:** OQ-001, what happens at a restart without connection.

### Story_004: Log out

- **Epic:** Access to the app
- **Dependencies:** Story_002
- **Description:** As a user, I want to log out, so that nobody else can use my account on this phone.
- **Acceptance criteria:**
  1. Given I am logged in, when I choose "Log out" on the Settings screen, then I see the login screen.
  2. Given I logged out, then the liked games kept in memory are cleared.
  3. Given I logged out, when I reopen the app, then I am not logged in (Story_003).
- **Test scenarios:** log out (TC-07, Cypress); liked games are gone after logging in with another account (new, Cypress).
- **Regression suite:** Yes.
- **Requirement:** requirement 5. Analysis: CAP-004, BR-AUTH-008.
- **Out of scope:** the message when logging out fails (Story_007).

### Story_005: Protect the app screens

- **Epic:** Access to the app
- **Dependencies:** Story_002
- **Description:** As the owner of the app, I want the app screens to be closed to people who are not logged in, so that only users see them.
- **Acceptance criteria:**
  1. Given I am not logged in, when I open Discover, My Games or Settings, then I see the login screen.
  2. Given I am logged in, then I see the three tabs.
  3. Given I am not logged in, then the login and register screens are available.
- **Test scenarios:** open the app logged out (TC-01, Cypress); open My Games and Settings by address while logged out (new, Cypress).
- **Regression suite:** Yes.
- **Requirement:** requirement 6. Analysis: CAP-005, BR-AUTH-009.
- **Out of scope:** roles other than a normal user.

## Epic 2: Better login and register screens

Purpose: close the gaps found in the analysis and make sure the screens are usable for everyone.
Scope: email check, failed logout message, accessibility, test account.
Source requirements: requirements 3, 5, 7 and 8.

### Story_006: Check the email address properly

- **Epic:** Better login and register screens
- **Dependencies:** Story_001, Story_002
- **Description:** As a visitor, I want to be told right away when my email address is not valid, so that I can correct it.
- **Acceptance criteria:**
  1. Given an email address of the form text@domain.tld without spaces, when I confirm on the login or register screen, then it is accepted.
  2. Given an email address without text before the `@`, without a domain, without a dot in the domain, or with a space, when I confirm, then the email field shows a message and nothing is sent.
  3. The same rule applies on the login and the register screen.
  4. The message appears in English or Dutch.
- **Test scenarios:** `a@b` is rejected, `name@@c.be` is rejected, `@c.be` is rejected, `name@domain.be` is accepted (all new, Cypress); an address with a space is rejected (manual on the phone, because the browser field does not accept a typed space).
- **Regression suite:** Yes.
- **Requirement:** requirement 3. Analysis: DEC-002, BR-AUTH-002, BR-AUTH-006, AF-AUTH-001, AF-AUTH-004.
- **Out of scope:** checking whether the mailbox exists.
- **Code change:** small. Today the app only checks for an `@`.

### Story_007: Tell the user when logging out fails

- **Epic:** Better login and register screens
- **Dependencies:** Story_004
- **Description:** As a user, I want to be told when logging out did not work, so that I know I am still logged in.
- **Acceptance criteria:**
  1. Given logging out fails, then I stay logged in and see a message that logging out failed.
  2. The message appears in English or Dutch.
  3. Given logging out works, then nothing changes compared to Story_004.
- **Test scenarios:** logging out fails (new, manual on the phone, for example flight mode, or checked in code review); normal logout still works (TC-07, Cypress).
- **Regression suite:** Yes.
- **Requirement:** requirement 3 and 5. Analysis: AF-AUTH-009, risk R-002 in the architecture.
- **Code change:** small. Today a failed logout is not caught.
- **Open questions:** none. If failing logout cannot be tested by hand, the code review records that.

### Story_008: Usable with a screen reader and readable errors

- **Epic:** Better login and register screens
- **Dependencies:** Story_001, Story_002
- **Description:** As a user with a screen reader, I want the login and register screens to be read out clearly, so that I can use them without seeing the screen.
- **Acceptance criteria:**
  1. Every input and button on the login and register screens has a label that a screen reader reads.
  2. Error messages are announced when they appear.
  3. The loading indicator has a label.
  4. The colour of error messages has a contrast ratio of at least 4.5:1 with the background, in light and in dark mode.
- **Test scenarios:** check labels and announcements with TalkBack on the phone (manual); check the contrast of the error colour (manual, with the theme values).
- **Regression suite:** No, manual check.
- **Requirement:** requirement 8. Analysis: NFR-ACC-001, NFR-ACC-002.
- **Out of scope:** headings and page language (planned in the accessibility extra).
- **Code change:** none expected. The labels and the colour were added earlier. If the check finds a gap, it is added as a new story.

### Story_009: Test account in the README

- **Epic:** Better login and register screens
- **Dependencies:** Story_002
- **Description:** As the lecturer, I want a test account in the README, so that I can log in and assess the app.
- **Acceptance criteria:**
  1. The README gives an email address and a password and says how to log in.
  2. The account works on the login screen.
- **Test scenarios:** log in with the account from the README (TC-04, Cypress).
- **Regression suite:** Yes, through TC-04.
- **Requirement:** requirement 7.
- **Out of scope:** the rest of the README.
- **Code change:** none. Done in the README already.
