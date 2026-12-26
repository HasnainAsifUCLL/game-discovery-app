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

**Expected result:** The three icons (compass, gamepad, sliders) are visible. The active tab is purple.

### TC-33: Consistent look in light and dark mode

**Where:** Both · **Cypress:** No

**Steps**

1. Look at buttons, cards and text on every screen in light and in dark mode.

**Expected result:** Colours, spacing and shapes are consistent. All text is readable.
