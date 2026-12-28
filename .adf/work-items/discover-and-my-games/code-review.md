# Code review: discover-and-my-games

> Inputs: `development-summary.md`, `stories.md`, the changed source and test files. Nothing was run by the reviewer except `npx tsc --noEmit`.

## Recommendation

**Pass with notes**, after one blocking finding that was fixed during the review (CR-D01). Testing can start once the table exists in Supabase.

## What was reviewed

`src/services/likedGamesService.ts`, `src/state/useGameStore.ts`, `src/state/useAuthStore.ts`, `app/(app)/index.tsx`, `app/(app)/my-games.tsx`, `src/i18n/translations.ts`, `cypress/e2e/discover.cy.ts`, `cypress/e2e/login.cy.ts` and `TESTPLAN.md`.

## Acceptance criteria coverage

| Story | Covered by | Remark |
| --- | --- | --- |
| Story_017 | Code, TC-09 | |
| Story_018 | Code, TC-10, TC-12 | Restart brings skipped games back: not tested (nothing is saved). |
| Story_019 | Code, TC-11, TC-29, TC-49 | The "Undo fails" message has no test (CR-D07). |
| Story_020 | Code, TC-11, TC-30 | |
| Story_021 | Code, TC-13 (manual) | |
| Story_022 | Code, TC-14, TC-15, TC-52 (manual) | |
| Story_023 | Code, TC-30, TC-50 | |
| Story_024 | Code, SQL, TC-48, TC-53 (manual) | The row level security itself is only tested through the app (TC-40). |
| Story_025 | Code, TC-48 | |
| Story_026 | Code, TC-40 | The late answer after a logout (CR-D01) is not tested. |
| Story_027 | Code, TC-51 | |
| Story_028 | Code, TC-47, TC-28 (manual) | TalkBack check still to be done. |

## Blocking findings

| ID | Finding | Status |
| --- | --- | --- |
| CR-D01 | `likeGame` and `unlikeGame` changed the list in memory after the database answered, without looking whether the user had logged out in the meantime. A like that finished after a logout could put the previous user's game in the list of the next user (Story_026, criterion 3). | **Fixed** during this review: both functions remember the counter at the start and do nothing when it changed (a `clear()` or a new load happened). `npx tsc --noEmit` shows no errors in the app code. |

## Non-blocking findings

| ID | Finding | Advice |
| --- | --- | --- |
| CR-D02 | `loadLikes()` fetches the whole catalogue again, while Discover also fetches it (R-007). | Accept for a small catalogue. Share the result if it grows. |
| CR-D03 | A like of a game that is no longer in the catalogue stays in the table but is not shown. `game_id` has no foreign key on purpose. | Accept. Documented in ADR006. |
| CR-D04 | My Games has no way to refresh. A like made on another phone shows only after a restart or a new login. | Accept, or add pull to refresh later. |
| CR-D05 | `void useGameStore.getState().loadLikes()` ignores the promise. This is safe because `loadLikes` catches every error itself. | Accept. |
| CR-D06 | Every Discover test now registers a new account, so each run creates about 8 accounts in Supabase and is slower. | Accept. Clean up the test accounts in Supabase from time to time. |
| CR-D07 | There is no test for "Undo fails" (`discover.undoFailed`). | Add a test if time allows. |
| CR-D08 | `getMyGames` in `gameService.ts` is unused (existed before this work item). | Remove it in a cleanup. |
| CR-D09 | Both screens are still long and hold their own logic (Discover about 190 lines). | Accept. Could be split in components with the extras. |
| CR-D10 | The tests TC-49 to TC-51 use failing requests (`cy.intercept`). They depend on the address `/rest/v1/liked_games`. | Accept. |
| CR-D11 | The table has to be created by hand (R-006). | Mention in the README. |

## Positive points

- All calls to Supabase stay in a service (starter rule). The screens do not know about the database.
- The list only changes after the database said yes, so the app never shows a like that was not saved.
- Row level security protects the likes, so even a bug in the app cannot show another user's likes. The app never sends a user id.
- Old answers are ignored with one small counter.
- New texts exist in English and Dutch and the messages have a live region.
- The comments with story id cover the new methods.

## Next action

Test agent: run all tests after the table exists, report what failed, and write the manual steps for the phone (TC-13, TC-52, TC-53 and the TalkBack check).
