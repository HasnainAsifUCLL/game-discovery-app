# Development summary: settings-and-notifications

> Written by the develop agent. Stories: `stories.md`. Status per story: `story-execution-tracker.md`.

## Todo list that was followed

1. Read the stories, the analysis, the architecture (section 12) and the code of this work item.
2. Story_011: one shared name check, used on the register screen and in Settings, with a new text in English and Dutch.
3. Story_022 and Story_020: give the reminder a fixed identifier, cancel only that one, and add a function that tells whether the permission is granted.
4. Story_020: check the permission each time the Settings screen is shown.
5. Story_021: plan the reminder again when the language changes while the reminder is on.
6. Add the comments with story id to the methods that contain logic.
7. Add Cypress tests and test plan cases for the new behaviour.
8. Check the result with `npx tsc --noEmit`.

## Changes per story

| Story | What changed | Files |
| --- | --- | --- |
| Story_010 | No behaviour changed. Comments with the story id on `handleSave`, `updateName` in the service and the store. | `app/(app)/settings.tsx`, `src/services/authService.ts`, `src/state/useAuthStore.ts` |
| Story_011 | New `MAX_NAME_LENGTH` (50) and `isNameTooLong`. The register screen and the Settings screen refuse a name of more than 50 characters with "Use at most 50 characters." (Dutch: "Gebruik hoogstens 50 tekens."). | `src/utils/validation.ts`, `app/register.tsx`, `app/(app)/settings.tsx`, `src/i18n/translations.ts` |
| Story_012, 013, 014, 015 | No behaviour changed. Comments with the story id on the settings store, the colour and language hooks and the type guards. | `src/state/useSettingsStore.ts`, `src/hooks/useColors.ts`, `src/hooks/useTranslation.ts`, `app/(app)/settings.tsx`, `src/services/settingsStorage.ts`, `src/services/settingsStorage.native.ts` |
| Story_016, 017, 018, 019 | No behaviour changed. Comments with the story id on the notification service and the handlers. | `src/services/notificationService.native.ts`, `src/services/notificationService.ts`, `app/(app)/settings.tsx` |
| Story_020 | New function `isNotificationPermissionGranted` (phone: reads the permission without asking, web: false). The Settings screen calls it each time it is shown (`useFocusEffect`). If the permission is gone while the reminder is on, the reminder is cancelled, the switch goes off and the blocked message is shown. | `src/services/notificationService.native.ts`, `src/services/notificationService.ts`, `app/(app)/settings.tsx` |
| Story_021 | When the language in use changes while the reminder is on, the Settings screen plans the reminder again with the texts of the new language. | `app/(app)/settings.tsx` |
| Story_022 | The reminder is planned with the identifier `daily-reminder-notification`. Switching it on or off now cancels only that notification and no longer all planned notifications. | `src/services/notificationService.native.ts` |
| Story_023 | No change. Depends on the TalkBack check. | — |

## Tests added

- `cypress/e2e/settings.cy.ts`: TC-49 (name of 50 accepted, 51 refused).
- `cypress/e2e/login.cy.ts`: TC-50 (name of 51 refused on the register screen).
- `TESTPLAN.md`: TC-49, TC-50 and the manual phone cases TC-51 (permission withdrawn later), TC-52 (reminder follows the language), TC-53 (switching the reminder does not remove a test notification).
- Other cases that the stories call "new" (saving the name fails, every tab in Dutch, light mode while the phone is dark, and so on) are left to the test agent.

## Rework after the first phone test (Story_036)

- On a Xiaomi phone the reminder did not appear at 18:00 after the phone had been restarted (TC-28, OQ-002). New Story_036: when the app starts and the reminder is on and the permission is granted, the app plans the reminder again (`app/_layout.tsx`). The existing reminder is replaced because it has the same identifier, and no permission is asked.
- New manual case TC-64 in `TESTPLAN.md`. Not tried yet (needs a new build).

## How it was checked

- `npx tsc --noEmit`: no errors in the app code. The `*.stories.tsx` files give the same Storybook module errors as before in this environment; not checked on Windows.
- The Cypress tests were **not run** by the develop agent. Run `npm run web` and `npm run cypress:run`.
- The notification changes (Story_020, 021, 022) can only be tried on a phone and were **not tried**.

## Gaps and risks

- A reminder that was planned by an older build of the app has no identifier. The new code cannot cancel it, so after updating the app over an old build a user may get the old and the new reminder. A fresh install of the final APK does not have this problem.
- Planning the reminder again after a language change also asks for the permission if it is not granted yet (the same function is used). This is unlikely because the reminder can only be on with permission.
- `useFocusEffect` and the language effect are not tested in Cypress (web has no notifications). They only run on the phone.

## Technical assumptions

- The identifier `daily-reminder-notification` differs from the Android channel `daily-reminder` on purpose.
- Cancelling a notification that does not exist does nothing and gives no error. This is not tried on a phone.
