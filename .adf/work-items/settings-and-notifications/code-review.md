# Code review: settings-and-notifications

> Written by the code-reviewer agent. Inputs: `development-summary.md`, `stories.md`, the changed source and test files (commit `620dea2`). The result of the Cypress run of this work item was not reported yet, so the tests are reviewed as written, not as run.

## Recommendation

**Pass with notes**, after one blocking finding that was fixed during the review (CR-S01). The remaining findings are non-blocking. Testing can start.

## What was reviewed

`app/(app)/settings.tsx`, `app/register.tsx`, `src/utils/validation.ts`, `src/services/notificationService.native.ts`, `src/services/notificationService.ts`, `src/state/useSettingsStore.ts`, `src/hooks/useColors.ts`, `src/hooks/useTranslation.ts`, `src/services/settingsStorage.ts`, `src/services/settingsStorage.native.ts`, `src/i18n/translations.ts`, `cypress/e2e/settings.cy.ts`, `cypress/e2e/login.cy.ts` and `TESTPLAN.md`.

## Acceptance criteria coverage

| Story | Covered by | Remark |
| --- | --- | --- |
| Story_010 | Code, TC-16, TC-17, TC-18 | "Saving fails" has no test yet (test agent). |
| Story_011 | Code, TC-49, TC-50 | Cypress tests added, run result not reported. |
| Story_012 | Code, TC-19, TC-20 | Light mode while the phone is dark is manual. |
| Story_013 | Code, TC-22, TC-23 | A check of all three tabs in Dutch is still missing (test agent). |
| Story_014 | Code, TC-21, TC-24 (manual) | OQ-001 still open. |
| Story_015 | Code, TC-25 | Cancelling the reminder is manual. |
| Story_016 | Code, TC-28, TC-29 (manual) | OQ-002 still open. |
| Story_017 | Code, TC-27 (manual) | |
| Story_018 | Code, TC-26 | |
| Story_019 | Code, TC-30 (manual) | |
| Story_020 | Code, TC-51 (manual) | Not tried on a phone. |
| Story_021 | Code, TC-52 (manual) | Not tried on a phone. |
| Story_022 | Code, TC-53 (manual) | Not tried on a phone. |
| Story_023 | Code, TC-33 (manual) | TalkBack check still to be done. |

## Blocking findings

| ID | Finding | Status |
| --- | --- | --- |
| CR-S01 | Story_023 says that messages that appear on the Settings screen (saved, test sent, blocked) are announced to a screen reader. The three message texts had no live region, so they were not announced. | **Fixed** during this review: `liveRegion="polite"` was added to the "saved" message, the "test sent" message and the "notifications blocked" message in `app/(app)/settings.tsx`. `npx tsc --noEmit` shows no errors in the app code. The result with TalkBack is still to be checked. |

## Non-blocking findings

| ID | Finding | Advice |
| --- | --- | --- |
| CR-S02 | `enableDailyReminder` is called without waiting and without a catch in the language effect. If planning fails there is no message and an unhandled error. The same was noted for the switch handler in earlier reviews. | Add a try and catch with a message when time allows. |
| CR-S03 | The reminder is planned again only while the Settings screen is mounted. If the phone language changes while the choice is "same as the phone", the reminder text follows only after the Settings screen has rendered again. | Accept. Known limit that goes with OQ-001. |
| CR-S04 | The reminder check on opening Settings runs again each time the switch changes, because the callback depends on `remindersEnabled`. This is harmless (one extra read of the permission) but not needed. | Accept. |
| CR-S05 | `isNameTooLong` counts UTF-16 characters, so an emoji counts as two. A name with many emoji can be refused earlier than 50 visible characters. | Accept. |
| CR-S06 | A reminder from an older build has no identifier and cannot be cancelled by the new code (development summary, risks). | Does not apply to a fresh install of the final APK. |
| CR-S07 | `app/(app)/settings.tsx` is now 295 lines and holds profile, appearance, language, reminders and logout. It was already flagged (CR-009, R-008). | Split into smaller components if time allows, for example a card per section. |
| CR-S08 | The `SettingsScreen` component itself has no comment with a story id. It mostly builds the screen from the handlers, which have comments. | Accept. |
| CR-S09 | TC-49 and TC-50 create real accounts in Supabase on each run (the same pattern as the other tests). | Accept. Clean up the test accounts in Supabase from time to time. |
| CR-S10 | `null` is still forced in a few places by the libraries (see CR-010 of `login-and-account`). The new code has none. | Accept. |

## Positive points

- The name rule is one function used in both places.
- Cancelling by identifier removes the side effect on other notifications.
- The permission check is small and goes through the service, so the screen never calls expo-notifications directly.
- Comments with the story id now cover the settings store, the hooks and the notification service.
- The new texts exist in English and Dutch.

## Next action

Test agent: fill the gaps in the table (saving the name fails, every tab in Dutch, light mode while the phone is dark, the Settings screen with TalkBack), run all tests, and write the manual steps for the phone (TC-21, TC-24, TC-27 to TC-30, TC-51 to TC-53, and the answers to OQ-001 and OQ-002).
