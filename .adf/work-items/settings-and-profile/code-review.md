# Code review: settings-and-profile

> Inputs: `development-summary.md`, `stories.md`, the changed source and test files (commit `620dea2`). The result of the Cypress run of this work item was not reported yet, so the tests are reviewed as written, not as run.

## Recommendation

**Pass with notes**, after one blocking finding that was fixed during the review (CR-S01). The remaining findings are non-blocking. Testing can start.

## What was reviewed

`app/(app)/settings.tsx`, `app/register.tsx`, `src/utils/validation.ts`, `src/state/useSettingsStore.ts`, `src/hooks/useColors.ts`, `src/hooks/useTranslation.ts`, `src/services/settingsStorage.ts`, `src/services/settingsStorage.native.ts`, `src/i18n/translations.ts`, `cypress/e2e/settings.cy.ts`, `cypress/e2e/login.cy.ts` and `TESTPLAN.md`.

## Acceptance criteria coverage

| Story | Covered by | Remark |
| --- | --- | --- |
| Story_010 | Code, TC-16, TC-17, TC-18 | "Saving fails" has no test yet (test agent). |
| Story_011 | Code, TC-44, TC-45 | Cypress tests added, run result not reported. |
| Story_012 | Code, TC-19, TC-20 | Light mode while the phone is dark is manual. |
| Story_013 | Code, TC-22, TC-23 | A check of all three tabs in Dutch is still missing (test agent). |
| Story_014 | Code, TC-21, TC-24 (manual) | OQ-001 still open. |
| Story_015 | Code, TC-25 | |
| Story_016 | Code, TC-28 (manual) | TalkBack check still to be done. |

## Blocking findings

| ID | Finding | Status |
| --- | --- | --- |
| CR-S01 | Story_016 says that messages that appear on the Settings screen (saved) are announced to a screen reader. The message text had no live region, so they were not announced. | **Fixed** during this review: `liveRegion="polite"` was added to the "saved" message in `app/(app)/settings.tsx`. `npx tsc --noEmit` shows no errors in the app code. The result with TalkBack is still to be checked. |

## Non-blocking findings

| ID | Finding | Advice |
| --- | --- | --- |
| CR-S02 | `isNameTooLong` counts UTF-16 characters, so an emoji counts as two. A name with many emoji can be refused earlier than 50 visible characters. | Accept. |
| CR-S03 | `app/(app)/settings.tsx` is now 295 lines and holds profile, appearance, language and logout. It was already flagged (CR-009, R-005). | Split into smaller components if time allows, for example a card per section. |
| CR-S04 | The `SettingsScreen` component itself has no comment with a story id. It mostly builds the screen from the handlers, which have comments. | Accept. |
| CR-S05 | TC-44 and TC-45 create real accounts in Supabase on each run (the same pattern as the other tests). | Accept. Clean up the test accounts in Supabase from time to time. |
| CR-S06 | `null` is still forced in a few places by the libraries (see CR-010 of `login-and-account`). The new code has none. | Accept. |

## Positive points

- The name rule is one function used in both places.
- Comments with the story id now cover the settings store and the hooks.
- The new texts exist in English and Dutch.

## Next action

Test agent: fill the gaps in the table (saving the name fails, every tab in Dutch, light mode while the phone is dark, the Settings screen with TalkBack), run all tests, and write the manual steps for the phone (TC-21, TC-24, and the answer to OQ-001).
