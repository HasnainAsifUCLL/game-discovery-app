# Documentation: settings-and-notifications

> Written by the documenter agent. Sources: `development-summary.md`, `test-results.md`, `code-review.md`, `stories.md`.
> This is not a release approval. It describes what the work item delivers, how to use and test it, and what is still open.

## What this work item delivers

The Settings screen lets the user change the name, choose light or dark mode, choose English or Dutch, reset these settings, and use a daily reminder as the native notification feature. The app can follow the phone for dark mode and language. This work item also covers the "settings takeover" and "notifications" native features.

| Story | Behaviour | Status |
| --- | --- | --- |
| Story_010 | See the email address and change the name | Done |
| Story_011 | The name has at most 50 characters (register and Settings) | Done (tested in Cypress) |
| Story_012 | Light, dark or the same as the phone | Done |
| Story_013 | English or Dutch, or the same as the phone | Done |
| Story_014 | Follow the phone (settings takeover) | Done (tried on a phone) |
| Story_015 | Reset the settings | Done |
| Story_016 | Switch the daily reminder on and off | Doing: the reminder did not appear after a restart on a Xiaomi phone (see limitations) |
| Story_017 | Send a test notification | Done (tried on a phone) |
| Story_018 | Explain on the web that notifications only work in the phone app | Done |
| Story_019 | Tell the user when notifications are blocked | Done (tried on a phone) |
| Story_020 | Check the permission when Settings opens | Done (tried on a phone) |
| Story_021 | Plan the reminder again when the language changes | Doing: phone check still to be done |
| Story_022 | Switching the reminder cancels only the reminder | Done (tried on a phone) |
| Story_036 | Plan the reminder again when the app starts | Doing: to be tried with a new build |
| Story_023 | Consistent look and usable with a screen reader | Doing: TalkBack check still to be done |

## What changed for the user

- **Name length:** a name of more than 50 characters is refused with "Use at most 50 characters." (Dutch: "Gebruik hoogstens 50 tekens."), on the register screen and in Settings.
- **Permission withdrawn later:** if the user blocks notifications in the phone settings while the reminder is on, the reminder is switched off when Settings is opened again and the "blocked" text is shown.
- **Reminder in the right language:** when the language is changed while the reminder is on, the reminder is planned again with the texts of the new language.
- **Test notification stays:** switching the reminder on or off no longer removes a test notification that is waiting.
- **Screen readers:** the messages "Saved.", "test notification sent" and "notifications are blocked" are announced when they appear (CR-S01).

## How to use it

- **Change the name:** Settings, type the name, "Save name".
- **Dark mode and language:** Settings, "Appearance" and "Language". "Same as my phone" follows the phone.
- **Reset:** Settings, "Reset settings". The choices go back to "same as the phone".
- **Daily reminder (phone only):** Settings, switch on the daily reminder and accept the permission. "Send test notification" shows a notification after 5 seconds.
- **On the web** the notification card only explains that notifications work in the phone app.

## Operational notes

- **Where settings are kept:** on the device (ADR005), per device, not per account. The name is kept in the account (DEC-004).
- **Notifications:** local notifications with `expo-notifications` (ADR006). No server and no push service are used.
- **Identifiers:** the reminder has the fixed identifier `daily-reminder-notification` and the Android channel is `daily-reminder`. They differ on purpose.
- **Permission:** the app asks for the notification permission when the reminder or the test notification is switched on, not at the start.
- **Builds:** nothing changed for the build. Notifications need the real APK or a development build, not the web version.

## How it was tested

- `npx tsc --noEmit`: no errors in the app code.
- Cypress: all specs passed, including `settings.cy.ts` (12 of 12: TC-16, 17, 18, 49, 54, 19, 20, 22, 55, 23, 25, 26) and TC-50 in `login.cy.ts`. Run by the developer on Windows.
- One test error was found and fixed along the way: TC-54 expected the wrong error text (the app is right). See `test-results.md`.
- **Tried on a phone (Xiaomi, build of 27 Dec 2026):** TC-21, 24, 27, 30, 51 and 53 passed. TC-28 failed (no reminder at 18:00 after a restart, see OQ-002). **Not tried yet:** TC-29, TC-52 (the reminder in Dutch at 18:00), TC-33 (TalkBack and look) and TC-64.

## Known limitations and open points

- **OQ-001 (answered):** the app follows a change of the phone's dark mode or language at once, while it is open.
- **OQ-002 (partly answered):** on a Xiaomi phone the reminder did not appear after the phone had been restarted. Xiaomi only restores planned notifications when the app has the Autostart right and no battery restriction. The app now plans the reminder again each time it starts (Story_036). Still to try without a restart.
- **Reminder text and the phone language (CR-S03):** with "same as the phone", the reminder text follows a language change of the phone only after the Settings screen has been shown again.
- **Failing to plan the reminder** after a language change gives no message (CR-S02).
- **Older builds (CR-S06):** a reminder planned by an old build cannot be cancelled by the new code. Install the final APK fresh.
- **Emoji count as two characters** in the 50-character limit (CR-S05).
- **`app/(app)/settings.tsx`** is 295 lines long (CR-S07). It may be split if time allows.
- **TalkBack** is not checked yet (Story_023).

## Follow-up recommendations

1. Build a new APK with Story_036 and try TC-64, TC-52 and TC-29 on the phone, plus TalkBack (TC-33). Stories 016, 021, 023 and 036 stay "Doing" until then.
2. Add a try and catch around planning the reminder in the language effect (CR-S02).
3. Split `settings.tsx` into smaller components if time allows (CR-S07).
4. In the final README, name these two native features (settings takeover and notifications) and describe how to test them (see the test steps in `test-results.md`).

## Changed and new files

- Changed: `app/(app)/settings.tsx`, `app/register.tsx`, `src/utils/validation.ts`, `src/services/notificationService.native.ts`, `src/services/notificationService.ts`, `src/i18n/translations.ts`, and comments in `src/state/useSettingsStore.ts`, `src/hooks/useColors.ts`, `src/hooks/useTranslation.ts`, `src/services/authService.ts`, `src/state/useAuthStore.ts`, `src/services/settingsStorage.ts`, `src/services/settingsStorage.native.ts`.
- Tests: `cypress/e2e/settings.cy.ts`, `cypress/e2e/login.cy.ts`, `TESTPLAN.md`.
