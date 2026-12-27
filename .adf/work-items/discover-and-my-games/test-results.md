# Test results: discover-and-my-games

> Written by the test agent. Inputs: `stories.md`, `development-summary.md`, `code-review.md`, `TESTPLAN.md`.
> The test agent cannot run Cypress or the phone in its own environment. The results below come from the run of all four specs that the developer did on Windows (pasted in the chat) or are marked `not run`.

## Summary

| Result | Number |
| --- | ---: |
| Passed (Cypress) | 13 |
| Failed | 0 |
| Not run yet (Cypress) | 0 |
| Passed (manual on the phone) | 2 (TC-60 and the restart part of TC-61) |
| Failed (manual on the phone) | 0 |
| Not run yet (manual on the phone) | 2 (the other phone part of TC-61, TC-33 with TalkBack) |

## Before the run

The table was created with `supabase/liked_games.sql` in the SQL editor of the Supabase project ("Success. No rows returned", reported by the developer).

## Checks

| Check | Result | Evidence |
| --- | --- | --- |
| `npx tsc --noEmit` | Passed for the app code and the Cypress files | No errors in the app code. 21 errors in `*.stories.tsx` ("Cannot find module '@storybook/react'") are an environment problem, not checked on Windows. |
| Cypress, all four specs | 42 of 43 passed | Run by the developer on Windows: `discover.cy.ts` 11 of 12, `login.cy.ts` 18 of 18, `navigation.cy.ts` 1 of 1, `settings.cy.ts` 12 of 12. |
| Cypress `discover.cy.ts` after the fix of TC-12 | 12 of 12 passed | Run by the developer on Windows. |

## Results per story

| Story | Test case | Result | Evidence |
| --- | --- | --- | --- |
| Story_024 | TC-09 Discover shows a game | Passed | Cypress run |
| Story_025 | TC-10 Skip shows the next game | Passed | Cypress run |
| Story_025 | TC-12 Empty state after the last game | Passed | Cypress run after the fix (the first run failed because of a test error, see Defects) |
| Story_026 | TC-11 Like saves the game | Passed | Cypress run |
| Story_026 | TC-34 Undo a like | Passed | Cypress run |
| Story_026 | TC-57 Saving a like fails | Passed | Cypress run |
| Story_027 | TC-11, TC-35 | Passed | Cypress run |
| Story_028 | TC-13 Discover without internet | Failed | Manual on the phone (Xiaomi, Android, build of 27 Dec 2026), reported by the developer. Found two faults (see Defects): the badge stayed offline and the loading did not stop. Fixed, to be tried again with a new build |
| Story_028 | TC-62 Badge after a failed load | Not run | Cypress, new |
| Story_028 | TC-63 Loading takes too long | Not run | Cypress, new |
| Story_029 | TC-14 My Games is empty at first | Passed | Cypress run |
| Story_029 | TC-15 A liked game appears | Passed | Cypress run |
| Story_029 | TC-60 Newest like first | Passed | Manual on the phone (Xiaomi, Android, build of 27 Dec 2026), reported by the developer |
| Story_030 | TC-35 Remove a game | Passed | Cypress run |
| Story_030 | TC-58 Removing fails | Passed | Cypress run |
| Story_031 | TC-56 Likes kept per user | Passed | Cypress run |
| Story_031 | TC-61 Likes after a restart and on another phone | Partly passed | Manual on the phone (Xiaomi, Android, build of 27 Dec 2026), reported by the developer: the likes stay after closing the app and opening it again. Logging in on another phone or in the browser was not tried yet |
| Story_032 | TC-56 | Passed | Cypress run |
| Story_033 | TC-45 Another user does not see the likes | Passed | Cypress run |
| Story_034 | TC-59 Likes cannot be loaded | Passed | Cypress run |
| Story_035 | TC-55 Every tab in Dutch | Passed earlier (work item `settings-and-notifications`), not run again for this work item | |
| Story_035 | TC-33 Look in light and dark, TalkBack | Not run | Manual on the phone |

## Defects

- **Test error found and solved:** TC-12 failed in the first run. The screenshot shows the first game (Elden Ring) still on the screen: the test started while the spinner was still shown (the likes load first now), so it found no Skip button and skipped nothing. The app was right. The set-up of the tests now waits until the Skip button is visible. The run was repeated and all 12 tests of `discover.cy.ts` passed.
- **Found on the phone (first try of the APK):** the badge "Database: offline" stayed after the connection was back, and loading without internet did not stop. Both were fixed (badge follows the loading, time limit of 10 seconds). TC-62 and TC-63 cover them. Not run yet.
- No other defects in the app. CR-D01 (a like finishing after a logout) was found in the code review and fixed. It has no automated test.

## Manual steps for the phone

1. **TC-13 no internet:** open Discover in airplane mode. *You should see:* "Could not load games" and "Try again". Turn the internet on and press "Try again": the games appear.
2. **TC-60 newest first:** like two games one after the other and open My Games. *You should see:* the second game at the top.
3. **TC-61 restart and other phone:** like a game, close the app completely, open it again, open My Games. *You should see:* the game. Log in with the same account in the browser: the game is there too.
4. **TalkBack (TC-33):** turn TalkBack on, press Like. *You should hear:* "Added to My Games: (title)" without touching the screen. Turn airplane mode on and press Like: you should hear "Could not save your like. Try again."

## Remaining risks

- The table must exist in Supabase before anything works (R-009). It exists now.
- The late-answer protection (CR-D01) is only checked by reading the code.
- Undo failing (`discover.undoFailed`) has no test.
- Row level security is checked only through the app. A second look in the Supabase dashboard (Authentication, Policies) is advised.

## Update 27 December 2026 (evening)

TC-13 again on the Xiaomi with the new build: passed. After restarting the app in flight mode, Discover stops loading and shows the message; after switching the internet on, Discover loads again and the badge shows "Database: online". Story_028 is Done.
