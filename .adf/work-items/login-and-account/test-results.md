# Test results: login-and-account

> Written by the test agent. Inputs: `stories.md`, `development-summary.md`, `code-review.md`, `TESTPLAN.md`.
> The test agent cannot run Cypress or the phone in its own environment. The results below come from runs the developer did on Windows (output pasted in the chat) or are marked `not run`.

## Summary

| Result | Number |
| --- | ---: |
| Passed | 20 |
| Failed | 0 |
| Not run yet (Cypress) | 0 |
| Not run yet (manual on the phone) | 1 (TC-47, TalkBack) |

The developer's earlier full run of all specs gave 29 of 30 passed. The one failure (TC-36) was an error in the test, which was fixed. The run of `login.cy.ts` after the fix gave 12 of 12 passed. The other specs (discover 8, navigation 1, settings 9) all passed in the full run.

## Checks

| Check | Result | Evidence |
| --- | --- | --- |
| `npx tsc --noEmit` | Passed for the app code | No errors in the app code. 21 errors in `*.stories.tsx` files ("Cannot find module '@storybook/react'") are a Storybook module problem in the environment of the agent. Not checked on Windows. |
| Cypress `login.cy.ts` | 12 of 12 passed | Run by the developer on Windows. |
| Cypress `login.cy.ts` after adding TC-41 to TC-45 | 17 of 17 passed | Run by the developer on Windows (reported in the chat). |

## Results per story

| Story | Test case | Result | Evidence |
| --- | --- | --- | --- |
| Story_001 | TC-05 Register a new account | Passed | Cypress run |
| Story_001 | TC-06 Too short password | Passed | Cypress run |
| Story_001 | TC-37 Invalid email on register | Passed | Cypress run |
| Story_001 | TC-41 Empty name | Passed | Cypress run |
| Story_001 | TC-42 Email already registered | Passed | Cypress run |
| Story_002 | TC-02 Wrong password | Passed | Cypress run |
| Story_002 | TC-03 Empty login form | Passed | Cypress run |
| Story_002 | TC-04 Log in with the test account | Passed | Cypress run |
| Story_002 | TC-43 No connection | Passed | Cypress run |
| Story_003 | TC-08 Login kept after a restart | Passed | Manual on the phone (Xiaomi, Android, build of 27 Dec 2026), reported by the developer |
| Story_003 | TC-39 Session expired message | Passed | Cypress run |
| Story_003 | TC-40 No message for a new visitor | Passed | Cypress run |
| Story_003 | TC-46 Restart without connection | Passed | Manual on the phone (Xiaomi, Android, build of 27 Dec 2026), reported by the developer. With flight mode on the user stays logged in (answer to OQ-001) |
| Story_004 | TC-07 Log out | Passed | Cypress run |
| Story_004 | TC-45 Liked games cleared | Passed | Cypress run |
| Story_005 | TC-01 Login screen when logged out | Passed | Cypress run |
| Story_005 | TC-44 Screens closed for a visitor | Passed | Cypress run |
| Story_006 | TC-36 Invalid email on login | Passed | Cypress run, after the fix |
| Story_006 | TC-37 Invalid email on register | Passed | Cypress run |
| Story_006 | TC-48 Email with a space | Passed | Manual on the phone (Xiaomi, Android, build of 27 Dec 2026), reported by the developer |
| Story_007 | TC-38 Logging out fails | Passed | Cypress run (answer 500 on the logout request) |
| Story_008 | TC-47 TalkBack on login and register | Not run | Manual on the phone |
| Story_009 | TC-04 Log in with the test account | Passed | Cypress run |

## Defects

- **Found and solved:** the first version of TC-36 typed an address with a space. The browser email field removes the space, so the address became valid and no message appeared. The app was right and the test was wrong. The test now uses `name@@c.be` and the space case moved to TC-48 (phone).
- **No open defects** are known.

## Manual steps for the phone

Install the latest APK (or use the web version where the case says Both), then do these in order and write the result next to each case in `TESTPLAN.md`:

1. **TC-08:** log in, close the app completely (swipe it away), open it again. Expect: still logged in.
2. **TC-46:** log in, close the app, switch on flight mode, open the app. Write down what happens. This answers OQ-001.
3. **TC-43 on the phone:** in flight mode press "Log in". Expect the "No connection" message.
4. **TC-38 on the phone:** in flight mode press "Log out" in Settings. Write down whether the message "Logging out failed. Try again." appears and you stay logged in.
5. **TC-48:** type `name @domain.be` and press "Log in". Expect "Enter a valid email address.".
6. **TC-47:** with TalkBack on, go through the login and register screens, including an error message.

## Risks that remain

- TC-42, TC-43 and TC-45 passed. They depend on how Supabase answers (an existing address, a cut-off request) and on the first game being likeable. A change at Supabase can break them without a bug in the app.
- TC-39 and TC-38 depend on internal details (storage key and logout address, see CR-007).
- The real expired-session case (a session that Supabase can no longer refresh) is not tried, only the marker case.
- iOS is not tested (CR-001).

## Next action

Developer: do the manual steps above on the phone and write the results next to the cases in `TESTPLAN.md`. The Cypress tests all passed (17 of 17). The risks about TC-42 and TC-43 did not occur in the run.
