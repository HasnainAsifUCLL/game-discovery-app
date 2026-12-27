# Test results: settings-and-notifications

> Written by the test agent. Inputs: `stories.md`, `development-summary.md`, `code-review.md`, `TESTPLAN.md`.
> The test agent cannot run Cypress or the phone in its own environment. The results come from runs the developer did on Windows (reported in the chat) or are marked `not run`.

## Summary

| Result | Number |
| --- | ---: |
| Passed (Cypress, reported by the developer) | 13 |
| Passed (manual on the phone) | 6 |
| Failed (manual on the phone) | 1 (TC-28, see Defects) |
| Not run yet (Cypress) | 0 |
| Not run yet (manual on the phone) | 4 (TC-29, TC-52, TC-33 and TC-64) |

The developer reported that all Cypress tests passed after the develop step, including TC-49 and TC-50. The test step added TC-54 and TC-55. In the run of `settings.cy.ts` (11 of 12 passed) TC-55 passed and TC-54 failed because of a wrong expectation in the test (see Defects). TC-54 was corrected and the run of `settings.cy.ts` was repeated: all tests passed (reported by the developer).

## Checks

| Check | Result | Evidence |
| --- | --- | --- |
| `npx tsc --noEmit` | Passed for the app code | No errors in the app code or the Cypress files. The 21 "@storybook/react" errors in `*.stories.tsx` are an environment problem, not checked on Windows. |
| Cypress, all specs | Passed | Run by the developer on Windows, "all tests passed" (before TC-54 and TC-55 were added). |
| Cypress `settings.cy.ts` with TC-54 and TC-55 | 11 of 12 passed, then all passed | First run: TC-54 failed (test error, see Defects). After the fix the developer reported that all tests passed (12 of 12). |

## Results per story

| Story | Test case | Result | Evidence |
| --- | --- | --- | --- |
| Story_010 | TC-16 Email and name shown | Passed | Cypress run |
| Story_010 | TC-17 Change the name | Passed | Cypress run |
| Story_010 | TC-18 Empty name | Passed | Cypress run |
| Story_010 | TC-54 Saving fails | Passed | Cypress run after the fix (the first run failed because of the wrong expected text) |
| Story_011 | TC-49 50 accepted, 51 refused in Settings | Passed | Cypress run |
| Story_011 | TC-50 Same on the register screen | Passed | Cypress run |
| Story_012 | TC-19 Dark mode | Passed | Cypress run |
| Story_012 | TC-20 Dark mode remembered | Passed | Cypress run |
| Story_012 | TC-21 Follows the phone | Passed | Manual on the phone (Xiaomi, Android, build of 27 Dec 2026), reported by the developer. The app follows at once (OQ-001) |
| Story_013 | TC-22 Dutch | Passed | Cypress run |
| Story_013 | TC-23 Dutch remembered | Passed | Cypress run |
| Story_013 | TC-55 Every tab in Dutch | Passed | Cypress run |
| Story_014 | TC-24 Language follows the phone | Passed | Manual on the phone (Xiaomi, Android, build of 27 Dec 2026), reported by the developer. The app follows at once (OQ-001) |
| Story_015 | TC-25 Reset | Passed | Cypress run |
| Story_016 | TC-28 Turn on the reminder | Failed | The switch could be turned on, but no reminder appeared at 18:00 after the phone had been restarted (Xiaomi). See Defects |
| Story_016 | TC-29 Turn off the reminder | Not run | Manual on the phone |
| Story_017 | TC-27 Test notification | Passed | Manual on the phone (Xiaomi, Android, build of 27 Dec 2026), reported by the developer |
| Story_018 | TC-26 Web explains notifications only on the phone | Passed | Cypress run |
| Story_019 | TC-30 Notifications blocked | Passed | Manual on the phone (Xiaomi, Android, build of 27 Dec 2026), reported by the developer |
| Story_020 | TC-51 Permission withdrawn later | Passed | Manual on the phone (Xiaomi, Android, build of 27 Dec 2026), reported by the developer |
| Story_021 | TC-52 Reminder follows the language | Not run | Manual on the phone |
| Story_022 | TC-53 Switching the reminder keeps a test notification | Passed | Manual on the phone (Xiaomi, Android, build of 27 Dec 2026), reported by the developer |
| Story_036 | TC-64 Reminder planned again when the app starts | Not run | Manual on the phone, with a new build |
| Story_023 | TC-33 Consistent look, labels, TalkBack | Not run | Manual on the phone (live regions from CR-S01 are only checked there) |

## Defects

- **Found on the phone:** the daily reminder did not appear at 18:00 on a Xiaomi phone that had been restarted about an hour before (TC-28, OQ-002). The code plans the reminder correctly. After a restart Android removes planned notifications, and Xiaomi only lets the app restore them with the Autostart right and without battery restriction. Reaction: Story_036 (the app plans the reminder again each time it starts, new code), and a note in the README. The reminder still has to be tried once without a restart.
- **Test error found and solved:** TC-54 first expected "Something went wrong.". The screenshot of the failed run shows the app answers "No connection. Check your internet and try again." under the name field, no "Saved." and the typed name stays in the field. Supabase treats a server error 500 as a temporary network error, so the app is right and the test was wrong. The test now expects the no-connection text.
- No defects in the app. The only finding of this work item (CR-S01, messages without a live region) was fixed in the code review. It is checked with TalkBack in TC-33.

## Manual steps for the phone

Use the latest APK (or an Expo build) and write the result next to each case in `TESTPLAN.md`.

1. **TC-27 test notification:** Settings, press "Send test notification", accept the permission. *You should see:* a message that it comes in 5 seconds, then a notification on the phone.
2. **TC-28 reminder on:** turn the daily reminder on. *You should see:* the switch on and a confirmation, no error. Answer for OQ-002: restart the phone and check the next day if the reminder still comes.
3. **TC-29 reminder off:** turn it off. *You should see:* the switch off and no reminder the next day.
4. **TC-30 blocked:** in the phone settings block notifications for the app, then turn the reminder on. *You should see:* the red "notifications are blocked" text and the switch stays off.
5. **TC-51 withdrawn later:** turn the reminder on, block notifications in the phone settings, go back to the app and open Settings again. *You should see:* the switch is off and the blocked text is shown.
6. **TC-52 language:** with the reminder on, change the language in the app. *You should see:* the next reminder text is in the new language.
7. **TC-53:** press "Send test notification", then switch the reminder on and off within 5 seconds. *You should see:* the test notification still arrives.
8. **TC-21 and TC-24 (OQ-001):** with the choice "same as the phone", change the phone to dark mode or another language while the app stays open. *Write down* if the app follows at once or only after a restart.
9. **TC-33 TalkBack:** turn TalkBack on, open Settings, save the name, send a test notification. *You should hear:* the message ("Saved.", the test notification text) without touching the screen again.

## Remaining risks

- Notifications (Story_016 to Story_022) cannot be tested in Cypress, so they only have manual checks until you do them on the phone.
- OQ-001 and OQ-002 stay open until the phone checks are done.
- An older build's reminder has no identifier (CR-S06): install the final APK fresh.
