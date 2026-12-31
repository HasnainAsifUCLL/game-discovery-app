# Documentation: settings-and-profile

> Sources: `development-summary.md`, `test-results.md`, `code-review.md`, `stories.md`.
> This is not a release approval. It describes what the work item delivers, how to use and test it, and what is still open.

## What this work item delivers

The Settings screen lets the user change the name, choose light or dark mode, choose English or Dutch, and reset these settings. The app can follow the phone for dark mode and language. This work item covers the "settings takeover" native feature.

| Story | Behaviour | Status |
| --- | --- | --- |
| Story_010 | See the email address and change the name | Done |
| Story_011 | The name has at most 50 characters (register and Settings) | Done (tested in Cypress) |
| Story_012 | Light, dark or the same as the phone | Done |
| Story_013 | English or Dutch, or the same as the phone | Done |
| Story_014 | Follow the phone (settings takeover) | Done (tried on a phone) |
| Story_015 | Reset the settings | Done |
| Story_016 | Consistent look and usable with a screen reader | Doing: TalkBack check still to be done |

## What changed for the user

- **Name length:** a name of more than 50 characters is refused with "Use at most 50 characters." (Dutch: "Gebruik hoogstens 50 tekens."), on the register screen and in Settings.
- **Screen readers:** the message "Saved." is announced when they appear (CR-S01).

## How to use it

- **Change the name:** Settings, type the name, "Save name".
- **Dark mode and language:** Settings, "Appearance" and "Language". "Same as my phone" follows the phone.
- **Reset:** Settings, "Reset settings". The choices go back to "same as the phone".

## Operational notes

- **Where settings are kept:** on the device (ADR005), per device, not per account. The name is kept in the account (DEC-002).
- **Builds:** nothing changed for the build.

## How it was tested

- `npx tsc --noEmit`: no errors in the app code.
- Cypress: all specs passed, including `settings.cy.ts` (11 of 11: TC-16, 17, 18, 44, 46, 19, 20, 22, 47, 23, 25) and TC-45 in `login.cy.ts`. Run by the developer on Windows.
- One test error was found and fixed along the way: TC-46 expected the wrong error text (the app is right). See `test-results.md`.
- **Tried on a phone (Xiaomi, build of 27 Dec 2026):** TC-21 and TC-24 passed. **Not tried yet:** TC-28 (TalkBack and look).

## Known limitations and open points

- **OQ-001 (answered):** the app follows a change of the phone's dark mode or language at once, while it is open.
- **Emoji count as two characters** in the 50-character limit (CR-S02).
- **`app/(app)/settings.tsx`** is 295 lines long (CR-S03). It may be split if time allows.
- **TalkBack** is not checked yet (Story_016).

## Follow-up recommendations

1. Try TC-28 (look and TalkBack) on the phone. Story_016 stays "Doing" until then.
2. Split `settings.tsx` into smaller components if time allows (CR-S03).
3. In the final README, name the native feature (settings takeover) and describe how to test it (see the test steps in `test-results.md`).

## Changed and new files

- Changed: `app/(app)/settings.tsx`, `app/register.tsx`, `src/utils/validation.ts`, `src/i18n/translations.ts`, and comments in `src/state/useSettingsStore.ts`, `src/hooks/useColors.ts`, `src/hooks/useTranslation.ts`, `src/services/authService.ts`, `src/state/useAuthStore.ts`, `src/services/settingsStorage.ts`, `src/services/settingsStorage.native.ts`.
- Tests: `cypress/e2e/settings.cy.ts`, `cypress/e2e/login.cy.ts`, `TESTPLAN.md`.
