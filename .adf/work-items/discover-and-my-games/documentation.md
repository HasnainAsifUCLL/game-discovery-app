# Documentation: discover-and-my-games

> Written by the documenter agent. Sources: `development-summary.md`, `test-results.md`, `code-review.md`, `stories.md`.
> This is not a release approval. It describes what the work item delivers, how to use and test it, and what is still open.
> **Test status:** the developer ran all Cypress specs: all 13 cases of this work item passed (TC-12 after a fix of the test). The phone checks are still to be done. See `test-results.md`.

## What this work item delivers

The user discovers games one at a time, likes them and finds them again in My Games. The likes now belong to the user: they stay after a restart and after logging in again, and nobody else sees them.

| Story | Behaviour | Status |
| --- | --- | --- |
| Story_024 | Show a game | Done |
| Story_025 | Skip a game and start over | Done |
| Story_026 | Like a game and undo, with messages when it fails | Done |
| Story_027 | Liked games are not shown on Discover again | Done |
| Story_028 | Message and "Try again" when the catalogue cannot be loaded | Doing: phone check to be done |
| Story_029 | My Games shows the liked games, newest first | Done (tried on a phone) |
| Story_030 | Remove a game, with a message when it fails | Done |
| Story_031 | Likes are saved per user in the database | Doing: likes stay after a restart (tried on a phone); logging in on another phone not tried yet |
| Story_032 | Likes are loaded after login, with a spinner | Done |
| Story_033 | The likes of one user are never shown to another | Done |
| Story_034 | Message and "Try again" when the likes cannot be loaded | Done |
| Story_035 | English, Dutch, light and dark mode, screen reader | Doing: TalkBack check to be done |

## What changed for the user

- **Likes are kept:** a liked game is still in My Games after closing the app, after logging out and in again, and on another phone.
- **Newest first:** My Games shows the game liked last at the top.
- **Honest messages:** a like is only shown as saved after it really was. If saving fails the user sees "Could not save your like. Try again." (Dutch: "Je like kon niet worden opgeslagen. Probeer opnieuw."). Undo and Remove have their own messages.
- **Spinner:** Discover and My Games show a spinner while the likes load, so a liked game does not show up on Discover for a moment.
- **Likes cannot be loaded:** My Games says "Could not load your games" with "Try again". Discover keeps working and shows all games.
- **Screen readers:** the new messages are announced when they appear.

## How to use it

- **Like:** Discover, "Like". "Undo" next to the message takes it back.
- **Remove:** My Games, "Remove" under a game.
- **Another phone:** log in with the same account. The likes are there.

## Operational notes

- **Create the table once:** run `supabase/liked_games.sql` in the SQL editor of the Supabase project. It creates the table `liked_games` and switches on row level security. Without it the app shows the "could not load" and "could not save" messages.
- **Row level security:** the database only returns and changes the rows of the logged in user. The app never sends a user id, and only the publishable key is used. No secret key is needed.
- **Data:** one row per user and game (`user_id`, `game_id` as text, `created_at`). A like of a game that is later removed from the catalogue stays in the table but is not shown.
- **Test accounts:** every Cypress run of the Discover tests creates about 8 accounts in Supabase. Remove the old `cypress.…@gamediscovery.com` accounts from time to time.
- **Builds:** nothing changed for the build (see the project context).

## How it was tested

- `npx tsc --noEmit`: no errors in the app code.
- **Cypress:** the developer ran all four specs: 42 of 43 passed. TC-12 failed in that run because the test started while the spinner was still shown (a test error: the test now waits for the first game). `discover.cy.ts` was run again: 12 of 12 passed. All 13 cases of this work item (TC-09, 10, 11, 12, 14, 15, 34, 35, 45, 56, 57, 58, 59) have passed.
- **Manual on the phone (Xiaomi):** TC-60 passed and TC-61 passed for closing and opening the app. TC-13 (no internet) found two faults that are fixed since (the database badge and the loading that did not stop) and has to be tried again with a new build. Not done yet: TC-61 on another phone or in the browser, and the TalkBack check.
- Details per case: `test-results.md` and `TESTPLAN.md`.

## Known limitations and open points

- **A like, undo and remove need a connection.** Without it the user sees a message and nothing changes (DEC-002).
- **Skipped games are not remembered** (DEC-004). After a restart they come back.
- **My Games cannot be refreshed.** A like made on another phone shows after a restart or a new login (CR-D04).
- **Only the last like can be undone** with the "Undo" button. Others are removed in My Games.
- **Discover also fetches the catalogue twice** (once for the list, once for the likes) (CR-D02).
- **No test for "Undo fails"** (CR-D07). The late answer after a logout (CR-D01) was checked by reading the code only.
- **Cypress tests create many accounts** (CR-D06).

## Follow-up recommendations

1. Do the manual checks on the phone (see `test-results.md`).
2. Mention the SQL file in the README (setup) when the README is rewritten.
3. Remove the unused `getMyGames` in `gameService.ts` in a cleanup (CR-D08).
4. Detail screen, nicer cards, collections and a genre filter come in the extras.

## Changed and new files

- New: `supabase/liked_games.sql`, `src/services/likedGamesService.ts`.
- Changed: `src/state/useGameStore.ts`, `src/state/useAuthStore.ts`, `app/(app)/index.tsx`, `app/(app)/my-games.tsx`, `src/i18n/translations.ts`.
- Tests: `cypress/e2e/discover.cy.ts`, `cypress/e2e/login.cy.ts`, `TESTPLAN.md`.
- ADF: `.adf/work-items/discover-and-my-games/`, `.adf/architecture/architecture.md` (section 13), `.adf/architecture/ADR007-likes-per-user-supabase-rls.md`.
