# Test results: discover-and-my-games

> Inputs: `stories.md`, `development-summary.md`, `code-review.md`, `TESTPLAN.md`.
> The test agent cannot run Cypress or the phone in its own environment. The results below come from the run of all four specs that the developer did on Windows (pasted in the chat) or are marked `not run`.

## Summary

| Result | Number |
| --- | ---: |
| Passed (Cypress) | 13 |
| Failed | 0 |
| Not run yet (Cypress) | 0 |
| Passed (manual on the phone) | 3 (TC-13, TC-51 and TC-52) |
| Failed (manual on the phone) | 0 |

## Before the run

The table was created in the SQL editor of the Supabase project ("Success. No rows returned", reported by the developer).

## Checks

| Check | Result | Evidence |
| --- | --- | --- |
| `npx tsc --noEmit` | Passed for the app code and the Cypress files | No errors in the app code. 21 errors in `*.stories.tsx` ("Cannot find module '@storybook/react'") are an environment problem, not checked on Windows. |
| Cypress, all four specs | 42 of 43 passed | Run by the developer on Windows: `discover.cy.ts` 11 of 12, `login.cy.ts` 18 of 18, `navigation.cy.ts` 1 of 1, `settings.cy.ts` 12 of 12. |
| Cypress `discover.cy.ts` after the fix of TC-12 | 12 of 12 passed | Run by the developer on Windows. |

## Results per story

| Story | Test case | Result | Evidence |
| --- | --- | --- | --- |
| Story_017 | TC-09 Discover shows a game | Passed | Cypress run |
| Story_018 | TC-10 Skip shows the next game | Passed | Cypress run |
| Story_018 | TC-12 Empty state after the last game | Passed | Cypress run after the fix (the first run failed because of a test error, see Defects) |
| Story_019 | TC-11 Like saves the game | Passed | Cypress run |
| Story_019 | TC-29 Undo a like | Passed | Cypress run |
| Story_019 | TC-48 Saving a like fails | Passed | Cypress run |
| Story_020 | TC-11, TC-30 | Passed | Cypress run |
| Story_021 | TC-13 Discover without internet | Passed | Manual on the phone (Android, build of 27 Dec 2026), reported by the developer. Found two faults (see Defects): the badge stayed offline and the loading did not stop. Fixed and tried again with a new build: passed |
| Story_021 | TC-53 Badge after a failed load | Passed | Cypress, new |
| Story_021 | TC-54 Loading takes too long | Passed | Cypress, new |
| Story_022 | TC-14 My Games is empty at first | Passed | Cypress run |
| Story_022 | TC-15 A liked game appears | Passed | Cypress run |
| Story_022 | TC-51 Newest like first | Passed | Manual on the phone (Android, build of 27 Dec 2026), reported by the developer |
| Story_023 | TC-30 Remove a game | Passed | Cypress run |
| Story_023 | TC-49 Removing fails | Passed | Cypress run |
| Story_024 | TC-47 Likes kept per user | Passed | Cypress run |
| Story_024 | TC-52 Likes after a restart and on another phone | Passed | Manual on the phone (Android, build of 27 Dec 2026), reported by the developer: the likes stay after closing the app and opening it again |
| Story_025 | TC-47 | Passed | Cypress run |
| Story_026 | TC-40 Another user does not see the likes | Passed | Cypress run |
| Story_027 | TC-50 Likes cannot be loaded | Passed | Cypress run |
| Story_028 | TC-46 Every tab in Dutch | Passed earlier (work item `settings-and-profile`), not run again for this work item | |
| Story_028 | TC-28 Look in light and dark | Passed | Manual on the phone |

## Defects

- **Test error found and solved:** TC-12 failed in the first run. The screenshot shows the first game (Elden Ring) still on the screen: the test started while the spinner was still shown (the likes load first now), so it found no Skip button and skipped nothing. The app was right. The set-up of the tests now waits until the Skip button is visible. The run was repeated and all 12 tests of `discover.cy.ts` passed.
- **Found on the phone (first try of the APK):** the badge "Database: offline" stayed after the connection was back, and loading without internet did not stop. Both were fixed (badge follows the loading, time limit of 10 seconds). TC-53 and TC-54 cover them.
- No other defects in the app. CR-D01 (a like finishing after a logout) was found in the code review and fixed. It has no automated test.

## Manual steps for the phone

1. **TC-13 no internet:** open Discover in airplane mode. *You should see:* "Could not load games" and "Try again". Turn the internet on and press "Try again": the games appear.
2. **TC-51 newest first:** like two games one after the other and open My Games. *You should see:* the second game at the top.
3. **TC-52 restart and other phone:** like a game, close the app completely, open it again, open My Games. *You should see:* the game. Log in with the same account in the browser: the game is there too.

## Remaining risks

- The table must exist in Supabase before anything works (R-006). It exists now.
- The late-answer protection (CR-D01) is only checked by reading the code.
- Undo failing (`discover.undoFailed`) has no test.
- Row level security is checked only through the app. A second look in the Supabase dashboard (Authentication, Policies) is advised.

## Update 27 December 2026 (evening)

TC-13 again on the phone with the new build: passed. After restarting the app in flight mode, Discover stops loading and shows the message; after switching the internet on, Discover loads again and the badge shows "Database: online". Story_021 is Done.
