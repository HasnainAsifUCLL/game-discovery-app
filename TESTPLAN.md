# Test plan

This is the test plan of Game Discovery. Every feature has step-by-step validation criteria. Each test case is either checked by hand or automated with Cypress (see `cypress/e2e`).

**Test account:** `test@gamediscovery.com` / `test1234`

**Where to test:** `Web` = in the browser (`npm run web`), `Phone` = in the installed Android app (APK), `Both` = in both.

---

## 1. Login and account

### TC-01: Login screen is shown when logged out

**Where:** Both · **Cypress:** Yes

**Steps**

1. Open the app without being logged in.

**Expected result:** The login screen opens (title "Log in"), not the tabs.

### TC-02: Wrong password is rejected

**Where:** Both · **Cypress:** Yes

**Steps**

1. On the login screen, enter a wrong password for the test account.
2. Press "Log in".

**Expected result:** The message "Wrong email or password." is shown. You stay on the login screen.

### TC-03: Empty login form shows messages

**Where:** Both · **Cypress:** Yes

**Steps**

1. Leave email and password empty.
2. Press "Log in".

**Expected result:** The messages "Enter a valid email address." and "Enter your password." are shown.

### TC-04: Log in with the test account

**Where:** Both · **Cypress:** Yes

**Steps**

1. Enter the test account.
2. Press "Log in".

**Expected result:** The Discover screen opens with three tabs: Discover, My Games, Settings.

### TC-05: Register a new account

**Where:** Both · **Cypress:** Yes

**Steps**

1. On the login screen press "Create an account".
2. Enter a name, a new email address and a password of 6 or more characters.
3. Press "Create account".

**Expected result:** A new account is created and the Discover screen opens.

### TC-06: Register with a too short password

**Where:** Both · **Cypress:** Yes

**Steps**

1. On the register screen enter a password of 5 characters.
2. Press "Create account".

**Expected result:** The message "Use at least 6 characters." is shown. No account is created.

### TC-07: Log out

**Where:** Both · **Cypress:** Yes

**Steps**

1. Log in.
2. Open Settings.
3. Press "Log out".

**Expected result:** The login screen opens. The tabs are no longer reachable.

### TC-08: Login is kept after restarting the app

**Where:** Phone · **Cypress:** No

**Steps**

1. Log in.
2. Close the app completely (swipe it away).
3. Open the app again.

**Expected result:** You are still logged in and the Discover screen opens.

### TC-36: Invalid email address on the login screen

**Where:** Both · **Cypress:** Yes

**Steps**

1. On the login screen enter a password.
2. Enter these email addresses one by one and press "Log in": `a@b`, `name@@c.be`, `@c.be`, `name@domain`. An address with a space is also refused, but the email field of the browser does not accept a typed space, so try that one on the phone.

**Expected result:** For each of them the message "Enter a valid email address." is shown and nothing is sent. An address like `name@domain.be` does not give this message.

### TC-37: Invalid email address on the register screen

**Where:** Both · **Cypress:** Yes

**Steps**

1. On the register screen enter a name and a password.
2. Enter the email address `a@b` and press "Create account".

**Expected result:** The message "Enter a valid email address." is shown. No account is created.

### TC-38: Logging out fails

**Where:** Both · **Cypress:** Yes

**Steps**

1. Log in and open Settings.
2. Make logging out fail (in Cypress the logout request is answered with an error; on the phone use flight mode).
3. Press "Log out".

**Expected result:** The message "Logging out failed. Try again." is shown and you stay logged in.

### TC-39: Session expired message

**Where:** Both · **Cypress:** Yes

**Steps**

1. Log in, then make the stored session unusable (in Cypress the marker "was logged in" is set while no session exists).
2. Open the app.

**Expected result:** The login screen opens with the message "Your session has expired. Please log in again.".

### TC-40: No expiry message for a new visitor

**Where:** Both · **Cypress:** Yes

**Steps**

1. Open the app without ever having logged in.

**Expected result:** The login screen opens and no expiry message is shown.

### TC-41: Empty name on the register screen

**Where:** Both · **Cypress:** Yes

**Steps**

1. On the register screen leave the name empty and enter a valid email address and a password.
2. Press "Create account".

**Expected result:** The message "Enter your name." is shown. No account is created.

### TC-42: Email address already registered

**Where:** Both · **Cypress:** Yes

**Steps**

1. On the register screen enter a name, the email address of the test account and a password.
2. Press "Create account".

**Expected result:** The message "This email already has an account. Try logging in." is shown. No account is created.

### TC-43: Logging in without a connection

**Where:** Both · **Cypress:** Yes

**Steps**

1. Make the connection fail (in Cypress the request is cut off; on the phone use flight mode).
2. Enter the test account and press "Log in".

**Expected result:** The message "No connection. Check your internet and try again." is shown and you stay on the login screen.

### TC-44: Screens are closed for a visitor

**Where:** Web · **Cypress:** Yes

**Steps**

1. Without logging in, open the address of My Games (`/my-games`).
2. Open the address of Settings (`/settings`).

**Expected result:** Both times the login screen opens. The tabs are not shown.

### TC-45: Another user does not see the liked games of the previous user

**Where:** Both · **Cypress:** Yes

**Steps**

1. Create account A, log in and like a game on Discover.
2. Log out in Settings.
3. Create account B and open My Games.

**Expected result:** My Games of account B is empty ("No games yet"). Nothing of account A is shown.

### TC-46: Restart without a connection (OQ-001)

**Where:** Phone · **Cypress:** No

**Steps**

1. Log in.
2. Close the app completely.
3. Switch on flight mode and open the app.

**Expected result:** Not known yet. Write down what happens: you stay logged in, or you reach the login screen (with or without a message). The result answers OQ-001 and is copied into `analysis.md`.

### TC-47: Login and register screens with TalkBack

**Where:** Phone · **Cypress:** No

**Steps**

1. Switch on TalkBack.
2. Go through the login screen and the register screen: the fields, the buttons and the title.
3. Press "Log in" with an empty form and with a wrong password.

**Expected result:** Every field and button is read out with its label. Error messages are read out when they appear. The loading indicator is read out as loading.

### TC-48: Email address with a space on the phone

**Where:** Phone · **Cypress:** No

**Steps**

1. On the login screen type an email address with a space in it, for example `name @domain.be`.
2. Press "Log in".

**Expected result:** The message "Enter a valid email address." is shown and nothing is sent.

### TC-50: Name too long on the register screen

**Where:** Both · **Cypress:** Yes

**Steps**

1. On the register screen enter a name of 51 characters, a valid email address and a password.
2. Press "Create account".

**Expected result:** The message "Use at most 50 characters." is shown. No account is created.

---

## 2. Discover

### TC-09: Discover shows a game

**Where:** Both · **Cypress:** Yes

**Steps**

1. Log in.
2. Look at the Discover screen.

**Expected result:** One game card is shown with title, genres, description, PEGI rating and playtime. The badge says "Database: online".

### TC-10: Skip shows the next game

**Where:** Both · **Cypress:** Yes

**Steps**

1. On Discover press "Skip".

**Expected result:** The next game is shown.

### TC-11: Like saves the game

**Where:** Both · **Cypress:** Yes

**Steps**

1. On Discover press "Like".

**Expected result:** The message "Added to My Games: (title)" is shown. The liked game no longer appears on Discover.

### TC-12: Empty state after the last game

**Where:** Both · **Cypress:** Yes

**Steps**

1. Skip every game until the last one has passed.

**Expected result:** The empty state "No more games" is shown with a "Start over" button.

### TC-13: Discover without internet

**Where:** Phone · **Cypress:** No

**Steps**

1. Turn off Wi-Fi and mobile data.
2. Open the Discover screen.

**Expected result:** The message "Could not load games" with a "Try again" button is shown. After turning the internet on and pressing "Try again" the game is shown.

---

## 3. My Games

### TC-14: My Games is empty at first

**Where:** Both · **Cypress:** Yes

**Steps**

1. Log in with an account that has not liked a game yet.
2. Open the My Games tab.

**Expected result:** The empty state "No games yet" is shown.

### TC-15: A liked game appears in My Games

**Where:** Both · **Cypress:** Yes

**Steps**

1. Like a game on Discover.
2. Open the My Games tab.

**Expected result:** The liked game is shown as a card.

### TC-34: Undo a Like

**Where:** Both · **Cypress:** Yes

**Steps**

1. On Discover press "Like".
2. Press "Undo" next to the message.

**Expected result:** The message disappears and the same game is shown again on Discover. It is not in My Games.

### TC-35: Remove a game from My Games

**Where:** Both · **Cypress:** Yes

**Steps**

1. Like a game on Discover.
2. Open the My Games tab and press "Remove" under the game.

**Expected result:** The game disappears from My Games and the empty state "No games yet" is shown. The game is shown on Discover again.

### TC-56: Liked games are kept per user

**Where:** Both · **Cypress:** Yes

**Steps**

1. Like a game on Discover.
2. Refresh the page (web) and open My Games.
3. Log out, log in again with the same account and open My Games.

**Expected result:** The liked game is in My Games after the refresh and after logging in again.

### TC-57: Saving a like fails

**Where:** Both · **Cypress:** Yes (the request is made to fail)

**Steps**

1. Make saving fail (Cypress answers error 500, on the phone use airplane mode).
2. Press "Like" on Discover.

**Expected result:** The message "Could not save your like. Try again." is shown, the same game stays on Discover and nothing is added to My Games.

### TC-58: Removing a game fails

**Where:** Both · **Cypress:** Yes (the request is made to fail)

**Steps**

1. Like a game, open My Games and make removing fail.
2. Press "Remove".

**Expected result:** The message "Could not remove the game. Try again." is shown and the game stays in My Games.

### TC-59: The likes cannot be loaded

**Where:** Both · **Cypress:** Yes (the request is made to fail)

**Steps**

1. Make loading the likes fail and open the app again.
2. Look at Discover, then open My Games.
3. Make loading work again and press "Try again".

**Expected result:** Discover still shows games. My Games shows "Could not load your games" with "Try again". After "Try again" the real list (or the empty state) is shown.

### TC-60: Newest like first

**Where:** Both · **Cypress:** No

**Steps**

1. Like two games, one after the other.
2. Open My Games.

**Expected result:** The game liked last is at the top.

### TC-61: Likes after a restart and on another phone

**Where:** Phone · **Cypress:** No

**Steps**

1. Like a game, close the app completely and open it again.
2. Log in with the same account on another phone or in the browser.

**Expected result:** The liked game is in My Games in both cases.

### TC-62: Database badge after a failed load

**Where:** Both · **Cypress:** Yes (the request is made to fail)

**Steps**

1. Make loading the games fail and open Discover.
2. Look at the badge, then make loading work again and press "Try again".

**Expected result:** "Could not load games" is shown and the badge says "Database: offline". After "Try again" the games are shown and the badge says "Database: online".

### TC-63: Loading takes too long

**Where:** Both · **Cypress:** Yes (the answer is delayed by 15 seconds)

**Steps**

1. Make the games answer very slowly (or use airplane mode on the phone) and open Discover.
2. Wait about 10 seconds.

**Expected result:** The spinner does not run forever. After about 10 seconds "Could not load games" and "Try again" are shown.

---

## 4. Settings and profile

### TC-16: Profile shows email and name

**Where:** Both · **Cypress:** Yes

**Steps**

1. Open the Settings tab.

**Expected result:** The email of the logged-in user and the current name are shown.

### TC-17: Change the name

**Where:** Both · **Cypress:** Yes

**Steps**

1. Change the name.
2. Press "Save name".

**Expected result:** The message "Saved." is shown. After refreshing or restarting the app the new name is still there.

### TC-18: Empty name is rejected

**Where:** Both · **Cypress:** Yes

**Steps**

1. Empty the name field.
2. Press "Save name".

**Expected result:** The message "Enter your name." is shown. The name is not changed.

### TC-49: Name length in Settings

**Where:** Both · **Cypress:** Yes

**Steps**

1. In Settings enter a name of 51 characters and press "Save name".
2. Enter a name of 50 characters and press "Save name".

**Expected result:** The 51 characters give the message "Use at most 50 characters." and nothing is saved. The 50 characters are saved ("Saved.").

### TC-54: Saving the name fails

**Where:** Both · **Cypress:** Yes (the request is made to fail)

**Steps**

1. In Settings change the name and press "Save name" while saving fails (in Cypress the request answers with error 500; on the phone use airplane mode).
2. Refresh or restart the app.

**Expected result:** A message is shown under the name field (with a server error the app shows "No connection. Check your internet and try again.") and "Saved." does not appear. After the refresh the old name is still shown.

---

## 5. Settings takeover: dark mode and language

### TC-19: Switch to dark mode

**Where:** Both · **Cypress:** Yes

**Steps**

1. Open Settings.
2. Under "Appearance" choose "Dark".

**Expected result:** The whole app turns dark (background, cards, tab bar, text).

### TC-20: Dark mode is remembered

**Where:** Both · **Cypress:** Yes

**Steps**

1. Choose "Dark".
2. Refresh the page or close and reopen the app.

**Expected result:** The app is still dark.

### TC-21: Dark mode follows the phone

**Where:** Phone · **Cypress:** No

**Steps**

1. Under "Appearance" choose "Same as my phone".
2. Switch the phone to dark mode.
3. Return to the app.

**Expected result:** The app follows the phone and turns dark. Switching the phone back to light makes the app light again.

### TC-22: Switch to Dutch

**Where:** Both · **Cypress:** Yes

**Steps**

1. Under "Language" choose "Nederlands".

**Expected result:** The tabs, titles, buttons and messages are in Dutch.

### TC-55: Every tab in Dutch

**Where:** Both · **Cypress:** Yes

**Steps**

1. In Settings choose "Nederlands".
2. Open the tabs Ontdekken, Mijn games and Instellingen one by one.

**Expected result:** The tab names are "Ontdekken", "Mijn games" and "Instellingen". The tab names stay in Dutch on every screen.

### TC-23: Dutch is remembered

**Where:** Both · **Cypress:** Yes

**Steps**

1. Choose "Nederlands".
2. Refresh the page or close and reopen the app.

**Expected result:** The app is still in Dutch.

### TC-24: Language follows the phone

**Where:** Phone · **Cypress:** No

**Steps**

1. Under "Language" choose "Same as my phone".
2. Set the phone language to Dutch (or English).
3. Reopen the app.

**Expected result:** The app is in the language of the phone (Dutch for a Dutch phone, English for any other language).

### TC-25: Reset settings

**Where:** Both · **Cypress:** Yes

**Steps**

1. Choose "Dark" and "Nederlands".
2. Press "Reset settings".

**Expected result:** Both settings return to "Same as my phone": the app follows the theme and the language of the phone again.

---

## 6. Notifications (native feature)

### TC-26: Notifications card on web

**Where:** Web · **Cypress:** Yes

**Steps**

1. Open Settings.
2. Look at the Notifications card.

**Expected result:** The text "Notifications only work in the phone app." is shown. There is no switch and no test button.

### TC-27: Send a test notification

**Where:** Phone · **Cypress:** No

**Steps**

1. Open Settings.
2. Press "Send test notification".
3. Allow notifications when Android asks.
4. Wait 5 seconds.

**Expected result:** The message "Test notification coming in 5 seconds." is shown. After 5 seconds a notification "Game Discovery - Time to discover a new game!" appears.

### TC-28: Turn on the daily reminder

**Where:** Phone · **Cypress:** No

**Steps**

1. Tick "Daily reminder at 18:00".
2. Allow notifications when Android asks.

**Expected result:** The box stays ticked. A reminder is planned for 18:00 every day.

### TC-29: Turn off the daily reminder

**Where:** Phone · **Cypress:** No

**Steps**

1. Untick "Daily reminder at 18:00".

**Expected result:** The box is unticked and the planned reminder is cancelled.

### TC-30: Notifications are blocked

**Where:** Phone · **Cypress:** No

**Steps**

1. Block notifications for the app in the phone settings.
2. Press "Send test notification".

**Expected result:** The message "Notifications are blocked. Allow them in your phone settings." and the button "Open phone settings" are shown. The button opens the phone settings of the app.

### TC-51: Permission withdrawn later

**Where:** Phone · **Cypress:** No

**Steps**

1. Switch the daily reminder on and allow notifications.
2. Leave the app and switch off the notifications for the app in the settings of the phone.
3. Open the app and go to Settings.

**Expected result:** The reminder switch is off and the message that notifications are blocked is shown, with the button to open the settings of the phone.

### TC-52: Reminder follows the language

**Where:** Phone · **Cypress:** No

**Steps**

1. Switch the daily reminder on while the language is English.
2. Change the language to Dutch.
3. Press "Testmelding sturen" and compare the text with the reminder (see the notification settings of the phone or wait for 18:00).

**Expected result:** The reminder is planned again with the Dutch text. The reminder switch stays on.

### TC-53: Switching the reminder does not remove a test notification

**Where:** Phone · **Cypress:** No

**Steps**

1. Press "Send test notification".
2. Within 5 seconds switch the daily reminder on, and then off.

**Expected result:** The test notification still appears after 5 seconds.

### TC-64: Reminder planned again when the app starts

**Where:** Phone · **Cypress:** No

**Steps**

1. Switch the daily reminder on in Settings.
2. Close the app completely and open it again.
3. Wait for 18:00 (do not restart the phone).

**Expected result:** The reminder appears at 18:00, once. On a Xiaomi phone, also give the app the "Autostart" right and "No restrictions" for the battery.

---

## 7. Consistent UX and UI

### TC-31: Every tab loads

**Where:** Both · **Cypress:** Yes

**Steps**

1. Open every tab: Discover, My Games, Settings.

**Expected result:** Each tab loads its content and shows its title.

### TC-32: Tab icons are visible

**Where:** Phone · **Cypress:** No

**Steps**

1. Look at the tab bar on each screen.

**Expected result:** The three icons (compass, gamepad, sliders) are visible. The active tab is red.

### TC-33: Consistent look in light and dark mode

**Where:** Both · **Cypress:** No

**Steps**

1. Look at buttons, cards and text on every screen in light and in dark mode.

**Expected result:** Colours, spacing and shapes are consistent. All text is readable.

---

## 8. Game details

### TC-65: Details under the card on Discover

**Where:** Both · **Cypress:** Yes

**Steps**

1. Open Discover and scroll down.

**Expected result:** Under the card and the buttons you see "About this game" with the full description and tiles for playing time, platforms and age rating.

### TC-66: Open the details from My Games

**Where:** Both · **Cypress:** Yes

**Steps**

1. Like a game on Discover and open My Games.
2. Press the game card.

**Expected result:** The detail screen of that game opens.

### TC-67: Back from the detail screen

**Where:** Both · **Cypress:** Yes

**Steps**

1. Like a game, open My Games, press the card and then "Back".

**Expected result:** You are in My Games again.

### TC-68: Game does not exist

**Where:** Web · **Cypress:** Yes

**Steps**

1. Open the address `/details/999999`.

**Expected result:** The message "Game not found" is shown and "Back" goes to Discover.

### TC-69: Details cannot be loaded

**Where:** Both · **Cypress:** Yes (the request is made to fail)

**Steps**

1. Open the details of a game from My Games without a connection (phone: flight mode).
2. Switch the connection on and press "Try again".

**Expected result:** First "Could not load this game" and a "Try again" button, after that the game is shown.

---

## 9. Look, accessibility and unit tests

### TC-70: New red and navy theme

**Where:** Phone · **Cypress:** No

**Steps**

1. Open every screen in light mode and then in dark mode.

**Expected result:** The look is the same on every screen (red buttons and active tab, navy background and cards). All text is readable. The colour pairs have a contrast of at least 4.5:1 (checked with a script).

### TC-71: TalkBack on every screen

**Where:** Phone · **Cypress:** No

**Steps**

1. Switch TalkBack on (Settings, Accessibility).
2. Go through the login, register, Discover, My Games, detail and Settings screens by swiping.

**Expected result:** Every button, field, card and switch is read out with a useful name and its role. Screen titles are read as headings. A game card is read as "Open details of (title)". Messages after an action are read out.

### TC-72: Unit tests of the checks

**Where:** Machine · **Cypress:** Yes (`cypress/e2e/unit/validation.cy.ts`)

**Steps**

1. Run `npm run unit`.

**Expected result:** The email check accepts correct addresses and refuses addresses without @, without domain or with a space. A name of 50 characters is allowed, 51 is refused.

### TC-73: Unit tests of the time limit

**Where:** Machine · **Cypress:** Yes (`cypress/e2e/unit/withTimeout.cy.ts`)

**Steps**

1. Run `npm run unit`.

**Expected result:** A fast request gives its value, a failing request passes on its error, a request that takes too long ends with the "no connection" error.

### TC-74: Pre-commit hook

**Where:** Machine · **Cypress:** No

**Steps**

1. Run `git config core.hooksPath .githooks` once.
2. Make a unit test fail on purpose (for example change `50` to `49` in `cypress/e2e/unit/validation.cy.ts`) and run `git commit`.
3. Undo the change and commit again.

**Expected result:** Step 2: "pre-commit: unit tests failed, commit stopped." and no commit is made. Step 3: the unit tests pass and the commit is made.

### TC-75: Swipe to like or skip

**Where:** Phone · **Cypress:** No

**Steps**

1. On Discover, drag the card slowly to the right and let go before halfway.
2. Swipe the card to the right.
3. Swipe the next card to the left.
4. Scroll down with your finger on the card.

**Expected result:** 1: the card goes back. 2: the game is liked ("Added to My Games"). 3: the game is skipped. 4: the page scrolls and nothing is liked or skipped. The buttons still work.

### TC-76: Images

**Where:** Both · **Cypress:** No

**Steps**

1. Open Discover, My Games and a detail screen.

**Expected result:** Every game shows its image on the card and on the detail screen. All images have the same wide shape and nothing is cut off.

### TC-77: Images without internet

**Where:** Phone · **Cypress:** No

**Steps**

1. Open the app and look at My Games with at least one liked game.
2. Switch on flight mode, close the app completely, open it again and open My Games.

**Expected result:** The images are still shown (they are stored in the app). A game without an image shows a coloured block with the first letter of the title. Nothing breaks.
