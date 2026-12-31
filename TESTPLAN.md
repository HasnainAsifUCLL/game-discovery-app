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

**Expected result:** The Discover screen opens with three tabs: Discover, My Games, Profile.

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
2. Open Settings (tab Profile, then "Settings").
3. Press "Log out".

**Expected result:** The login screen opens. The tabs are no longer reachable.

### TC-08: Login is kept after restarting the app

**Where:** Phone · **Cypress:** No

**Steps**

1. Log in.
2. Close the app completely (swipe it away).
3. Open the app again.

**Expected result:** You are still logged in and the Discover screen opens.

### TC-31: Invalid email address on the login screen

**Where:** Both · **Cypress:** Yes

**Steps**

1. On the login screen enter a password.
2. Enter these email addresses one by one and press "Log in": `a@b`, `name@@c.be`, `@c.be`, `name@domain`. An address with a space is also refused, but the email field of the browser does not accept a typed space, so try that one on the phone.

**Expected result:** For each of them the message "Enter a valid email address." is shown and nothing is sent. An address like `name@domain.be` does not give this message.

### TC-32: Invalid email address on the register screen

**Where:** Both · **Cypress:** Yes

**Steps**

1. On the register screen enter a name and a password.
2. Enter the email address `a@b` and press "Create account".

**Expected result:** The message "Enter a valid email address." is shown. No account is created.

### TC-33: Logging out fails

**Where:** Both · **Cypress:** Yes

**Steps**

1. Log in and open Settings (tab Profile, then "Settings").
2. Make logging out fail (in Cypress the logout request is answered with an error; on the phone use flight mode).
3. Press "Log out".

**Expected result:** The message "Logging out failed. Try again." is shown and you stay logged in.

### TC-34: Session expired message

**Where:** Both · **Cypress:** Yes

**Steps**

1. Log in, then make the stored session unusable (in Cypress the marker "was logged in" is set while no session exists).
2. Open the app.

**Expected result:** The login screen opens with the message "Your session has expired. Please log in again.".

### TC-35: No expiry message for a new visitor

**Where:** Both · **Cypress:** Yes

**Steps**

1. Open the app without ever having logged in.

**Expected result:** The login screen opens and no expiry message is shown.

### TC-36: Empty name on the register screen

**Where:** Both · **Cypress:** Yes

**Steps**

1. On the register screen leave the name empty and enter a valid email address and a password.
2. Press "Create account".

**Expected result:** The message "Enter your name." is shown. No account is created.

### TC-37: Email address already registered

**Where:** Both · **Cypress:** Yes

**Steps**

1. On the register screen enter a name, the email address of the test account and a password.
2. Press "Create account".

**Expected result:** The message "This email already has an account. Try logging in." is shown. No account is created.

### TC-38: Logging in without a connection

**Where:** Both · **Cypress:** Yes

**Steps**

1. Make the connection fail (in Cypress the request is cut off; on the phone use flight mode).
2. Enter the test account and press "Log in".

**Expected result:** The message "No connection. Check your internet and try again." is shown and you stay on the login screen.

### TC-39: Screens are closed for a visitor

**Where:** Web · **Cypress:** Yes

**Steps**

1. Without logging in, open the address of My Games (`/my-games`).
2. Open the address of Settings (`/settings`).

**Expected result:** Both times the login screen opens. The tabs are not shown.

### TC-40: Another user does not see the liked games of the previous user

**Where:** Both · **Cypress:** Yes

**Steps**

1. Create account A, log in and like a game on Discover.
2. Log out in Settings.
3. Create account B and open My Games.

**Expected result:** My Games of account B is empty ("No games yet"). Nothing of account A is shown.

### TC-41: Restart without a connection (OQ-001)

**Where:** Phone · **Cypress:** No

**Steps**

1. Log in.
2. Close the app completely.
3. Switch on flight mode and open the app.

**Expected result:** Not known yet. Write down what happens: you stay logged in, or you reach the login screen (with or without a message). The result answers OQ-001 and is copied into `analysis.md`.

### TC-42: Login and register screens with TalkBack

**Where:** Phone · **Cypress:** No

**Steps**

1. Switch on TalkBack.
2. Go through the login screen and the register screen: the fields, the buttons and the title.
3. Press "Log in" with an empty form and with a wrong password.

**Expected result:** Every field and button is read out with its label. Error messages are read out when they appear. The loading indicator is read out as loading.

### TC-43: Email address with a space on the phone

**Where:** Phone · **Cypress:** No

**Steps**

1. On the login screen type an email address with a space in it, for example `name @domain.be`.
2. Press "Log in".

**Expected result:** The message "Enter a valid email address." is shown and nothing is sent.

### TC-45: Name too long on the register screen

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

### TC-29: Undo a Like

**Where:** Both · **Cypress:** Yes

**Steps**

1. On Discover press "Like".
2. Press "Undo" next to the message.

**Expected result:** The message disappears and the same game is shown again on Discover. It is not in My Games.

### TC-30: Remove a game from My Games

**Where:** Both · **Cypress:** Yes

**Steps**

1. Like a game on Discover.
2. Open the My Games tab and press "Remove" under the game.

**Expected result:** The game disappears from My Games and the empty state "No games yet" is shown. The game is shown on Discover again.

### TC-48: Liked games are kept per user

**Where:** Both · **Cypress:** Yes

**Steps**

1. Like a game on Discover.
2. Refresh the page (web) and open My Games.
3. Log out, log in again with the same account and open My Games.

**Expected result:** The liked game is in My Games after the refresh and after logging in again.

### TC-49: Saving a like fails

**Where:** Both · **Cypress:** Yes (the request is made to fail)

**Steps**

1. Make saving fail (Cypress answers error 500, on the phone use airplane mode).
2. Press "Like" on Discover.

**Expected result:** The message "Could not save your like. Try again." is shown, the same game stays on Discover and nothing is added to My Games.

### TC-50: Removing a game fails

**Where:** Both · **Cypress:** Yes (the request is made to fail)

**Steps**

1. Like a game, open My Games and make removing fail.
2. Press "Remove".

**Expected result:** The message "Could not remove the game. Try again." is shown and the game stays in My Games.

### TC-51: The likes cannot be loaded

**Where:** Both · **Cypress:** Yes (the request is made to fail)

**Steps**

1. Make loading the likes fail and open the app again.
2. Look at Discover, then open My Games.
3. Make loading work again and press "Try again".

**Expected result:** Discover still shows games. My Games shows "Could not load your games" with "Try again". After "Try again" the real list (or the empty state) is shown.

### TC-52: Newest like first

**Where:** Both · **Cypress:** No

**Steps**

1. Like two games, one after the other.
2. Open My Games.

**Expected result:** The game liked last is at the top.

### TC-53: Likes after a restart and on another phone

**Where:** Phone · **Cypress:** No

**Steps**

1. Like a game, close the app completely and open it again.
2. Log in with the same account on another phone or in the browser.

**Expected result:** The liked game is in My Games in both cases.

### TC-54: Database badge after a failed load

**Where:** Both · **Cypress:** Yes (the request is made to fail)

**Steps**

1. Make loading the games fail and open Discover.
2. Look at the badge, then make loading work again and press "Try again".

**Expected result:** "Could not load games" is shown and the badge says "Database: offline". After "Try again" the games are shown and the badge says "Database: online".

### TC-55: Loading takes too long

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

1. Open the tab Profile and press "Settings".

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

### TC-44: Name length in Settings

**Where:** Both · **Cypress:** Yes

**Steps**

1. In Settings enter a name of 51 characters and press "Save name".
2. Enter a name of 50 characters and press "Save name".

**Expected result:** The 51 characters give the message "Use at most 50 characters." and nothing is saved. The 50 characters are saved ("Saved.").

### TC-46: Saving the name fails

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

1. Open Settings (tab Profile, then "Settings").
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

### TC-47: Every tab in Dutch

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

## 6. Consistent UX and UI

### TC-26: Every tab loads

**Where:** Both · **Cypress:** Yes

**Steps**

1. Open every tab: Discover, My Games, Settings.

**Expected result:** Each tab loads its content and shows its title.

### TC-27: Tab icons are visible

**Where:** Phone · **Cypress:** No

**Steps**

1. Look at the tab bar on each screen.

**Expected result:** The three icons (compass, gamepad, person) are visible. The active tab is red.

### TC-28: Consistent look in light and dark mode

**Where:** Both · **Cypress:** No

**Steps**

1. Look at buttons, cards and text on every screen in light and in dark mode.

**Expected result:** Colours, spacing and shapes are consistent. All text is readable.

---

## 7. Game details

### TC-56: Details under the card on Discover

**Where:** Both · **Cypress:** Yes

**Steps**

1. Open Discover and scroll down.

**Expected result:** Under the card and the buttons you see "About this game" with the full description and tiles for playing time, platforms and age rating.

### TC-57: Open the details from My Games

**Where:** Both · **Cypress:** Yes

**Steps**

1. Like a game on Discover and open My Games.
2. Press the game card.

**Expected result:** The detail screen of that game opens.

### TC-58: Back from the detail screen

**Where:** Both · **Cypress:** Yes

**Steps**

1. Like a game, open My Games, press the card and then "Back".

**Expected result:** You are in My Games again.

### TC-59: Game does not exist

**Where:** Web · **Cypress:** Yes

**Steps**

1. Open the address `/details/999999`.

**Expected result:** The message "Game not found" is shown and "Back" goes to Discover.

### TC-60: Details cannot be loaded

**Where:** Both · **Cypress:** Yes (the request is made to fail)

**Steps**

1. Open the details of a game from My Games without a connection (phone: flight mode).
2. Switch the connection on and press "Try again".

**Expected result:** First "Could not load this game" and a "Try again" button, after that the game is shown.

---

## 8. Look, accessibility and unit tests

### TC-61: New red and navy theme

**Where:** Phone · **Cypress:** No

**Steps**

1. Open every screen in light mode and then in dark mode.

**Expected result:** The look is the same on every screen (red buttons and active tab, navy background and cards). All text is readable. The colour pairs have a contrast of at least 4.5:1 (checked with a script).

### TC-62: TalkBack on every screen

**Where:** Phone · **Cypress:** No

**Steps**

1. Switch TalkBack on (Settings, Accessibility).
2. Go through the login, register, Discover, My Games, detail and Settings screens by swiping.

**Expected result:** Every button, field, card and switch is read out with a useful name and its role. Screen titles are read as headings. A game card is read as "Open details of (title)". Messages after an action are read out.

### TC-63: Unit tests of the checks

**Where:** Machine · **Cypress:** Yes (`cypress/e2e/unit/validation.cy.ts`)

**Steps**

1. Run `npm run unit`.

**Expected result:** The email check accepts correct addresses and refuses addresses without @, without domain or with a space. A name of 50 characters is allowed, 51 is refused.

### TC-64: Unit tests of the time limit

**Where:** Machine · **Cypress:** Yes (`cypress/e2e/unit/withTimeout.cy.ts`)

**Steps**

1. Run `npm run unit`.

**Expected result:** A fast request gives its value, a failing request passes on its error, a request that takes too long ends with the "no connection" error.

### TC-65: Pre-commit hook

**Where:** Machine · **Cypress:** No

**Steps**

1. Run `git config core.hooksPath .githooks` once.
2. Make a unit test fail on purpose (for example change `50` to `49` in `cypress/e2e/unit/validation.cy.ts`) and run `git commit`.
3. Undo the change and commit again.

**Expected result:** Step 2: "pre-commit: unit tests failed, commit stopped." and no commit is made. Step 3: the unit tests pass and the commit is made.

### TC-66: Swipe to like or skip

**Where:** Phone · **Cypress:** No

**Steps**

1. On Discover, drag the card slowly to the right and let go before halfway.
2. Swipe the card to the right.
3. Swipe the next card to the left.
4. Scroll down with your finger on the card.

**Expected result:** 1: the card goes back. 2: the game is liked ("Added to My Games"). 3: the game is skipped. 4: the page scrolls and nothing is liked or skipped. The buttons still work.

### TC-67: Images

**Where:** Both · **Cypress:** No

**Steps**

1. Open Discover, My Games and a detail screen.

**Expected result:** Every game shows its image on the card and on the detail screen, whole and in its own shape, running to the edges of the card. The genres and the title are under the image. Nothing is cut off.

### TC-68: Images without internet

**Where:** Phone · **Cypress:** No

**Steps**

1. Open the app and look at My Games with at least one liked game.
2. Switch on flight mode, close the app completely, open it again and open My Games.

**Expected result:** The images are still shown (they are stored in the app). A game without an image shows a coloured block with the first letter of the title. Nothing breaks.

---

## 9. More games and preferences

### TC-69: Filter rules

**Where:** Machine · **Cypress:** Yes (`unit/gameFilter.cy.ts`)

**Steps**

1. Run `npm run unit`.

**Expected result:** The filter hides liked games, games above the age limit and games of another genre, counts the games hidden by the age limit, and gives the genres within the limit in alphabetical order.

### TC-70: The age limit is kept

**Where:** Both · **Cypress:** Yes

**Steps**

1. Open Settings (tab Profile, then "Settings") and choose the age limit "Up to PEGI 12".
2. Refresh the page (on the phone: close the app and open it again).
3. Open Settings (tab Profile, then "Settings").

**Expected result:** The age limit "Up to PEGI 12" is still chosen.

### TC-71: Games above the age limit are hidden

**Where:** Both · **Cypress:** Yes

**Steps**

1. In Settings choose "Up to PEGI 3".
2. Open Discover and skip through all games.

**Expected result:** Only games with PEGI 3 are shown. No game with a higher age rating appears.

### TC-72: Genre filter

**Where:** Both · **Cypress:** Yes

**Steps**

1. On Discover press the button "Genre" and then the genre "Roguelike".
2. Like the game that is shown.
3. Press "Show all genres".

**Expected result:** Step 1 closes the list, the button says "Genre: Roguelike" and only games of that genre are shown. Step 2 shows "No games left in this genre" and the button "Show all genres". Step 3 shows all games again from the first one.

### TC-73: Games hidden by the age limit

**Where:** Both · **Cypress:** Yes

**Steps**

1. In Settings choose "Up to PEGI 3".
2. On Discover like every game that is shown.

**Expected result:** The message says that games with a higher age rating than PEGI 3 are hidden and that the limit can be changed in Settings.

### TC-74: Genre buttons follow the age limit

**Where:** Both · **Cypress:** Yes

**Steps**

1. On Discover press the button "Genre" and look at the genres.
2. In Settings choose "Up to PEGI 3", go back to Discover and open the button "Genre" again.

**Expected result:** First the genre "Roguelike" is there. After step 2 it is gone and "Racing" and "All" are there.

### TC-75: Age limit and genre row on the phone

**Where:** Phone · **Cypress:** No

**Steps**

1. Open Settings (tab Profile, then "Settings"), scroll to "Preferences", choose "Up to PEGI 12". Close the app completely and open it again.
2. On Discover, press the button "Genre" and choose a genre.

**Expected result:** The choice is still there after step 1. In step 2 the list opens with all genres in view and the card stays where it is while the list is closed. After the choice the list closes, the button shows the genre and only games of that genre appear. The buttons are easy to hit.

### TC-76: Images in their own shape on the phone

**Where:** Phone · **Cypress:** No

**Steps**

1. Look at Doom Eternal (tall), Animal Crossing (square) and Overcooked 2 (wide) on Discover, in My Games and on the detail screen.

**Expected result:** Every image is whole and runs to the edges of the card, with the genres and the title under it. On Discover the buttons "Skip" and "Like" are in view or one short scroll away.

### TC-77: Ranking rules

**Where:** Machine · **Cypress:** Yes (`unit/recommendations.cy.ts`)

**Steps**

1. Run `npm run unit`.

**Expected result:** Without likes the order does not change and no reason is given. With likes, the games that share a genre with a liked game come first and name that game. A genre of several liked games counts more. The reason is the newest liked game that shares a genre.

### TC-78: Recommendation after a like

**Where:** Both · **Cypress:** Yes

**Steps**

1. Open Discover. The first game is Elden Ring and no reason is shown.
2. Press Like.

**Expected result:** The message "Added to My Games: Elden Ring" appears and the next game says "Because you liked Elden Ring".

### TC-79: Dutch genres and descriptions (rules)

**Where:** Machine · **Cypress:** Yes (`unit/gameText.cy.ts`)

**Steps**

1. Run `npm run unit`.

**Expected result:** A genre becomes its Dutch name and an unknown genre keeps its own name. The Dutch description is used in Dutch and the English one otherwise (also when the Dutch one is empty).

### TC-80: Genre buttons in Dutch

**Where:** Both · **Cypress:** Yes

**Steps**

1. In Settings choose "Nederlands".
2. Open Discover, press the button "Genre" and look at the genres.

**Expected result:** The buttons show "Actie" and "Open wereld" instead of "Action" and "Open world". On a game card the description is in Dutch.

### TC-81: Undo a skip

**Where:** Both · **Cypress:** Yes

**Steps**

1. On Discover press "Skip" and note the title in "Skipped: <title>".
2. Press "Undo".

**Expected result:** Step 1 shows the next game and the message "Skipped: <title>" with the button "Undo". Step 2 shows the skipped game again and the message is gone.

### TC-82: The message does not move the screen

**Where:** Phone · **Cypress:** No

**Steps**

1. On Discover press "Like" and look at the buttons "Skip" and "Like" and at the button "Genre".
2. Press "Skip" and look again. Wait a few seconds.

**Expected result:** The message with "Undo" floats over the top of the screen. The card and the buttons stay where they were and are fully in view. The message goes away after a few seconds.

---

## 10. Profile and who the games are for

### TC-83: Statistics and initials (rules)

**Where:** Machine · **Cypress:** Yes

**Steps**

1. Run `npm run unit`.

**Expected result:** Without likes there is no favourite genre and no age rating. With likes the games are counted, the genre that comes up most is found and the highest PEGI is given. With a tie the genre that comes first in the alphabet wins. "Cypress Tester" gives "CT" and an empty name gives "?".

### TC-84: Statistics on the profile

**Where:** Both · **Cypress:** Yes

**Steps**

1. Log in with a new account and open the tab Profile.
2. Go to Discover, like a game and open the tab Profile again.

**Expected result:** In step 1 the number of liked games is 0 and the genre and the PEGI show a dash. In step 2 the number is 1 and the genre and the highest PEGI are filled in.

### TC-85: "For myself"

**Where:** Both · **Cypress:** Yes

**Steps**

1. Register a new account.
2. On "Who are you finding games for?" choose "For myself" and press "Start exploring".
3. Open Settings through the profile.

**Expected result:** The question is shown in step 1. After step 2 the tabs are shown. In step 3 the age limit "Up to PEGI 18" is chosen.

### TC-86: "For my child"

**Where:** Both · **Cypress:** Yes

**Steps**

1. Register a new account.
2. Choose "For my child" (the age is 10) and press "Start exploring".
3. Look at Discover and open Settings through the profile.

**Expected result:** After step 2 the tabs are shown. Discover does not show games above PEGI 7 (for example "Elden Ring"). In Settings "Up to PEGI 7" is chosen.

### TC-87: The question is asked once

**Where:** Both · **Cypress:** Yes

**Steps**

1. Register a new account and answer the question.
2. Refresh the page.

**Expected result:** After step 2 the tabs are shown and the question is not asked again.

### TC-88: Profile and question on the phone

**Where:** Phone · **Cypress:** No

**Steps**

1. Install the new APK and log in. Look at the first screen.
2. Choose "For my child", press the plus button twice and press "Start exploring".
3. Look at the button at the top of Discover, at Discover itself and at the tab bar.
4. Open the tab Profile. Like a game on Discover and look at the statistics again. Switch the language to Dutch and look again.
5. Press "Settings" on the profile and go back.
6. Close the app completely, open it again and log out and in.

**Expected result:** The question fits on the screen, under the status bar, and the buttons are easy to hit. The age is 12 and the text says games above PEGI 12 are hidden. The button at the top says "For my child" and no games above PEGI 12 are shown. The tab bar has three tabs (Discover, My Games, Profile). The statistics change after a like and are in Dutch. Settings opens from the profile and the back button returns. The question does not come back in step 6.

### TC-89: Age to PEGI (rules)

**Where:** Machine · **Cypress:** Yes

**Steps**

1. Run `npm run unit`.

**Expected result:** Ages 3 to 6 give PEGI 3, 7 to 11 give PEGI 7, 12 to 15 give PEGI 12 and 16 to 17 give PEGI 16.

### TC-90: The age of the child sets the limit

**Where:** Both · **Cypress:** Yes

**Steps**

1. Register a new account and choose "For my child".
2. Press the plus button twice, then the minus button six times, then the plus button six times.
3. Press "Start exploring" and open Settings through the profile.

**Expected result:** After the first plus presses the age is 12 and the text says games above PEGI 12 are hidden. After the minus presses the age is 6 and it says PEGI 3. At the end the age is 12 and in Settings "Up to PEGI 12" is chosen.

### TC-91: The profile shows the last liked game

**Where:** Both · **Cypress:** Yes

**Steps**

1. Register a new account, like a game and open the tab Profile.
2. Press the game under "Recently liked".

**Expected result:** The profile shows the name, the initials and the liked game. Step 2 opens the detail screen of that game.

### TC-92: Open the question again

**Where:** Both · **Cypress:** Yes

**Steps**

1. On Discover press the button at the top ("For myself").
2. Choose "For my child" and press "Start exploring".
3. Open the tab Profile and press the row "Discovering for ...", choose again and press "Start exploring".

**Expected result:** Step 1 opens the question with "For myself" chosen. After step 2 the button says "For my child" and no games above PEGI 7 are shown. In step 3 the profile row says "Discovering for my child (10 years)".

### TC-93: Settings opens from the profile

**Where:** Both · **Cypress:** Yes

**Steps**

1. Look at the tab bar.
2. Open the tab Profile and press "Settings".
3. Press "Back".

**Expected result:** The tab bar has no tab Settings. Step 2 shows Settings (name field and preferences). Step 3 returns to the profile.

### TC-94: Options for the profile picture

**Where:** Both · **Cypress:** Yes

**Steps**

1. Log in with a new account and open the tab Profile.
2. Press "Change photo".

**Expected result:** First the round picture shows the initials and no options are shown. After step 2 the buttons "Take a photo" and "Choose from gallery" are shown, and no button "Remove photo", because there is no picture yet.

### TC-95: Profile picture on the phone (native feature)

**Where:** Phone · **Cypress:** No

**Steps**

1. Install the new APK, log in and open the tab Profile.
2. Press "Change photo" and then "Take a photo". Allow the camera, take a photo and confirm it (make it square if asked).
3. Press "Change photo" and then "Choose from gallery", choose a picture and confirm.
4. Close the app completely and open it again. Look at the profile.
5. Press "Change photo" and "Remove photo".
6. Press "Change photo", "Take a photo" and refuse the permission (if the phone asks again, refuse; if it does not ask any more, take the permission away in the settings of the phone first).
7. Log out, register or log in as another user on the same phone and open the profile.

**Expected result:** After step 2 and 3 the round picture shows the photo instead of the initials. After step 4 the picture is still there. After step 5 the initials are back and the button "Remove photo" is gone. After step 6 the message "No permission for the camera ..." is shown and the picture stays as it was. In step 7 the other user does not see the picture of the first user.
