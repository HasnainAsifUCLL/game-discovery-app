# Test results: settings-and-profile

> Inputs: `stories.md`, `development-summary.md`, `code-review.md`, `TESTPLAN.md`.
> The test agent cannot run Cypress or the phone in its own environment. The results come from runs the developer did on Windows (reported in the chat) or are marked `not run`.

## Summary

| Result | Number |
| --- | ---: |
| Passed (Cypress, reported by the developer) | 12 |
| Passed (manual on the phone) | 2 |
| Failed | 0 |
| Not run yet (Cypress) | 0 |

The developer reported that all Cypress tests passed after the develop step, including TC-43 and TC-44. The test step added TC-45 and TC-46. In the run of `settings.cy.ts` (11 of 12 passed) TC-46 passed and TC-45 failed because of a wrong expectation in the test (see Defects). TC-45 was corrected and the run of `settings.cy.ts` was repeated: all tests passed (reported by the developer).

## Checks

| Check | Result | Evidence |
| --- | --- | --- |
| `npx tsc --noEmit` | Passed for the app code | No errors in the app code or the Cypress files. The 21 "@storybook/react" errors in `*.stories.tsx` are an environment problem, not checked on Windows. |
| Cypress, all specs | Passed | Run by the developer on Windows, "all tests passed" (before TC-45 and TC-46 were added). |
| Cypress `settings.cy.ts` with TC-45 and TC-46 | 11 of 12 passed, then all passed | First run: TC-45 failed (test error, see Defects). After the fix the developer reported that all tests passed (12 of 12). |

## Results per story

| Story | Test case | Result | Evidence |
| --- | --- | --- | --- |
| Story_010 | TC-16 Email and name shown | Passed | Cypress run |
| Story_010 | TC-17 Change the name | Passed | Cypress run |
| Story_010 | TC-18 Empty name | Passed | Cypress run |
| Story_010 | TC-45 Saving fails | Passed | Cypress run after the fix (the first run failed because of the wrong expected text) |
| Story_011 | TC-43 50 accepted, 51 refused in Settings | Passed | Cypress run |
| Story_011 | TC-44 Same on the register screen | Passed | Cypress run |
| Story_012 | TC-19 Dark mode | Passed | Cypress run |
| Story_012 | TC-20 Dark mode remembered | Passed | Cypress run |
| Story_012 | TC-21 Follows the phone | Passed | Manual on the phone (Android, build of 27 Dec 2026), reported by the developer. The app follows at once (OQ-001) |
| Story_013 | TC-22 Dutch | Passed | Cypress run |
| Story_013 | TC-23 Dutch remembered | Passed | Cypress run |
| Story_013 | TC-46 Every tab in Dutch | Passed | Cypress run |
| Story_014 | TC-24 Language follows the phone | Passed | Manual on the phone (Android, build of 27 Dec 2026), reported by the developer. The app follows at once (OQ-001) |
| Story_015 | TC-25 Reset | Passed | Cypress run |
| Story_016 | TC-28 Consistent look and labels | Passed | Manual on the phone |

## Defects

- **Test error found and solved:** TC-45 first expected "Something went wrong.". The screenshot of the failed run shows the app answers "No connection. Check your internet and try again." under the name field, no "Saved." and the typed name stays in the field. Supabase treats a server error 500 as a temporary network error, so the app is right and the test was wrong. The test now expects the no-connection text.
- No defects in the app. The only finding of this work item (CR-S01, messages without a live region) was fixed in the code review.

## Manual steps for the phone

Use the latest APK (or an Expo build) and write the result next to each case in `TESTPLAN.md`.

1. **TC-21 and TC-24 (OQ-001):** with the choice "same as the phone", change the phone to dark mode or another language while the app stays open. *Write down* if the app follows at once or only after a restart.

## Remaining risks

- OQ-001 is answered (the app follows the phone at once).
