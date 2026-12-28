# Stories: discover-and-my-games

> Sources: `requirements.md`, `analysis.md`, `analysis-open-questions.md`, `.adf/architecture/architecture.md` (section 13) and ADR006, `.adf/project-context.md`.
> Story numbers continue after the stories of `settings-and-profile` (Story_010 to Story_016), so a story id in the code points to one story only.
> Stories 017, 018, 020, 021, 022 and 028 describe behaviour that is already built. Stories 019, 023, 024, 025, 026 and 027 need a code change (likes per user).
> Existing test cases are `TC-09` to `TC-15`, `TC-29` and `TC-30` in `TESTPLAN.md`. New cases are `TC-40` (changed) and `TC-48` to `TC-53`.

## Epic 1: Discover

Purpose: the user discovers games one at a time and decides to skip or like them.
Scope: showing a game, skip, like, undo, empty states, loading the catalogue.
Source requirements: requirements 1 to 5.

### Story_017: Show a game

- **Epic:** Discover
- **Dependencies:** login-and-account Story_005
- **Description:** As a user, I want to see one game at a time with its main facts, so that I can decide quickly if it is fun.
- **Acceptance criteria:**
  1. Given I open Discover, then I see a game with its genres, title, description, PEGI rating and playing time.
  2. Given the games are loading, then I see a spinner.
- **Test scenarios:** shows a game with its details (TC-09, Cypress).
- **Regression suite:** Yes.
- **Requirement:** requirement 1. Analysis: CAP-001.
- **Out of scope:** a detail screen.

### Story_018: Skip a game and start over

- **Epic:** Discover
- **Dependencies:** Story_017
- **Description:** As a user, I want to skip a game, so that I can look at the next one.
- **Acceptance criteria:**
  1. Given a game is shown, when I press "Skip", then the next game is shown.
  2. Given I skipped the last game, then I see "No more games" and a "Start over" button.
  3. Given I press "Start over", then the skipped games are shown again from the first.
  4. Given I restart the app, then skipped games are shown again (a skip is not saved).
- **Test scenarios:** skip shows the next game (TC-10, Cypress); empty state after the last game (TC-12, Cypress).
- **Regression suite:** Yes.
- **Requirement:** requirements 2 and 4. Analysis: CAP-002, BR-GAM-002, DEC-004.
- **Out of scope:** remembering skips.

### Story_019: Like a game and undo

- **Epic:** Discover
- **Dependencies:** Story_017, Story_024
- **Description:** As a user, I want to like a game and be able to take it back, so that My Games holds what I really want.
- **Acceptance criteria:**
  1. Given a game is shown, when I press "Like", then the like is saved, I see "Added to My Games: (title)" with an "Undo" button, and the next game is shown.
  2. Given I press "Undo", then the like is removed, the message disappears and the game is shown again.
  3. Given saving the like fails, then I see "Could not save your like. Try again.", the same game stays and nothing is added to My Games.
  4. Given undoing fails, then the like stays and I see "Could not undo your like. Try again."
  5. These messages are announced by a screen reader and exist in English and Dutch.
- **Test scenarios:** like saves the game (TC-11, Cypress); undo (TC-29, Cypress); saving fails (TC-49, Cypress with a failing request).
- **Regression suite:** Yes.
- **Requirement:** requirements 2, 3 and 7. Analysis: CAP-003, CAP-004, BR-GAM-003, AF-GAM-004 to 006, DEC-002.
- **Code change:** the like is saved in the database first; error messages are new.

### Story_020: Hide liked games and show empty states

- **Epic:** Discover
- **Dependencies:** Story_019, Story_025
- **Description:** As a user, I want games I already liked not to come back on Discover, so that I only see new games.
- **Acceptance criteria:**
  1. Given I liked a game, then it is not shown on Discover again.
  2. Given every game is liked, then "No more games" says so and points to My Games, without "Start over".
  3. Given I remove a game from My Games, then it can be shown on Discover again.
- **Test scenarios:** a liked game no longer appears (TC-11, Cypress); a removed game comes back (TC-30, Cypress).
- **Regression suite:** Yes.
- **Requirement:** requirement 4. Analysis: BR-GAM-001, AF-GAM-003.
- **Out of scope:** none.

### Story_021: Catalogue cannot be loaded

- **Epic:** Discover
- **Dependencies:** Story_017
- **Description:** As a user, I want to know when the games cannot be loaded and try again, so that I am not left with an empty screen.
- **Acceptance criteria:**
  1. Given the catalogue cannot be loaded, then I see "Could not load games" and a "Try again" button.
  2. Given I press "Try again", then the games are loaded again.
  3. Given the app runs, then a badge shows whether the database is online. The badge follows the loading of the games: "offline" after a failed load and "online" after a successful one, also after "Try again".
  4. Given loading takes longer than 10 seconds, then the user sees "Could not load games" and "Try again" and not a spinner that never stops.
- **Test scenarios:** Discover without internet (TC-13, manual on the phone); badge after a failed load (TC-54, Cypress); loading takes too long (TC-55, Cypress).
- **Regression suite:** No (manual).
- **Requirement:** requirement 5. Analysis: AF-GAM-001.
- **Out of scope:** none.

## Epic 2: My Games

Purpose: the user finds the liked games again and can remove them.
Scope: showing, removing, empty state.
Source requirements: requirements 6 and 7.

### Story_022: Show the liked games, newest first

- **Epic:** My Games
- **Dependencies:** Story_019, Story_025
- **Description:** As a user, I want to see the games I liked, so that I can find them again.
- **Acceptance criteria:**
  1. Given I liked games, then My Games shows them as cards, the newest like first.
  2. Given I liked no games, then I see "No games yet" with an explanation.
- **Test scenarios:** empty at first (TC-14, Cypress); a liked game appears (TC-15, Cypress); newest first (TC-52, manual).
- **Regression suite:** Yes.
- **Requirement:** requirement 6. Analysis: CAP-005, BR-GAM-004, DEC-005.
- **Out of scope:** collections.

### Story_023: Remove a game

- **Epic:** My Games
- **Dependencies:** Story_022, Story_024
- **Description:** As a user, I want to remove a game from My Games, so that the list stays what I want.
- **Acceptance criteria:**
  1. Given a game is in My Games, when I press "Remove", then it leaves My Games and the like is removed in the database.
  2. Given removing fails, then the game stays and I see "Could not remove the game. Try again."
  3. The message is announced by a screen reader and exists in English and Dutch.
- **Test scenarios:** remove a game (TC-30, Cypress); removing fails (TC-50, Cypress with a failing request).
- **Regression suite:** Yes.
- **Requirement:** requirement 6. Analysis: CAP-006, AF-GAM-009, DEC-002.
- **Code change:** the like is removed in the database first; the error message is new.

## Epic 3: Likes per user

Purpose: the likes belong to the user and are never lost or mixed up.
Scope: saving in the database, loading, separation between users, load failure.
Source requirements: requirement 7.

### Story_024: Keep the likes per user in the database

- **Epic:** Likes per user
- **Dependencies:** login-and-account Story_002
- **Description:** As a user, I want my likes to be saved on my account, so that I do not lose them.
- **Acceptance criteria:**
  1. Given I like a game, then a like for my account is saved in the table `liked_games`.
  2. Given I like a game that is already liked, then it counts as saved and there is no error.
  3. Given I remove a like, then it is removed from the table.
  4. The database only returns and changes the likes of the logged in user.
- **Test scenarios:** the likes stay after a refresh and after logging in again (TC-48, Cypress); likes after a restart and on another phone (TC-53, manual).
- **Regression suite:** Yes.
- **Requirement:** requirement 7. Analysis: CAP-007, INV-GAM-002, INV-GAM-003, DEC-001.
- **Code change:** new table `liked_games` (created in the Supabase SQL editor) and new service `likedGamesService.ts`.

### Story_025: Load the likes after login

- **Epic:** Likes per user
- **Dependencies:** Story_024
- **Description:** As a user, I want my likes to be there when I open the app, so that Discover does not show games I already liked.
- **Acceptance criteria:**
  1. Given I log in, register or the app restores my session, then my likes are loaded.
  2. Given the likes are loading, then Discover and My Games show a spinner.
  3. Given the likes are loaded, then Discover does not show liked games.
- **Test scenarios:** likes after a refresh (TC-48, Cypress).
- **Regression suite:** Yes.
- **Requirement:** requirement 7. Analysis: BR-GAM-005, BR-GAM-006, DEC-003.
- **Code change:** `useAuthStore` starts the load; the screens wait for it.

### Story_026: Likes of one user are never shown to another

- **Epic:** Likes per user
- **Dependencies:** Story_024, login-and-account Story_004
- **Description:** As a user, I want nobody else to see my likes, so that my taste stays private.
- **Acceptance criteria:**
  1. Given I log out, then the likes in memory are cleared.
  2. Given another user logs in on the same phone, then they only see their own likes.
  3. Given a save or load finishes after I logged out, then the result is ignored.
- **Test scenarios:** another user does not see the likes of the previous user (TC-40, Cypress).
- **Regression suite:** Yes.
- **Requirement:** requirement 7. Analysis: INV-GAM-003, AF-GAM-010, NFR-SEC-002.
- **Code change:** `clear()` at logout and a counter that ignores old answers.

### Story_027: Likes cannot be loaded

- **Epic:** Likes per user
- **Dependencies:** Story_025
- **Description:** As a user, I want to know when my likes cannot be loaded, and still be able to use the app.
- **Acceptance criteria:**
  1. Given the likes cannot be loaded, then My Games shows "Could not load your games" and a "Try again" button.
  2. Given the likes cannot be loaded, then Discover still shows games.
  3. Given I press "Try again", then the likes are loaded again.
- **Test scenarios:** the likes cannot be loaded and the user tries again (TC-51, Cypress with a failing request).
- **Regression suite:** Yes.
- **Requirement:** requirement 7. Analysis: CAP-008, BR-GAM-007, AF-GAM-008, DEC-003.
- **Code change:** error state in the store and in My Games.

## Epic 4: Quality of the two screens

Purpose: the two screens look and speak like the rest of the app and can be used with a screen reader.
Source requirements: requirements 8 and 9.

### Story_028: English, Dutch, light and dark mode, screen reader

- **Epic:** Quality of the two screens
- **Dependencies:** Story_017, Story_022
- **Description:** As a user, I want Discover and My Games in my language and look, usable with a screen reader.
- **Acceptance criteria:**
  1. All texts of both screens, including the new messages, exist in English and Dutch.
  2. Both screens are readable in light and dark mode.
  3. Buttons have a label and messages that appear are announced by a screen reader.
- **Test scenarios:** every tab in Dutch (TC-47, Cypress); consistent look in light and dark (TC-28, manual); TalkBack on both screens (manual).
- **Regression suite:** Partly.
- **Requirement:** requirements 8 and 9. Analysis: NFR-ACC-001, NFR-LOC-001, NFR-USE-001.
- **Out of scope:** none.
