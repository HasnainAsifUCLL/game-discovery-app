# Documentation: login-and-account

> Written by the documenter agent. Sources: `development-summary.md`, `test-results.md`, `code-review.md`, `stories.md`.
> This is not a release approval. It describes what the work item delivers, how to use and test it, and what is still open.

## What this work item delivers

A user can create an account, log in, stay logged in, and log out. The app screens are closed to people who are not logged in. Messages for mistakes appear in English or Dutch.

| Story | Behaviour | Status |
| --- | --- | --- |
| Story_001 | Create an account with a name, email address and password | Done |
| Story_002 | Log in with email address and password | Done |
| Story_003 | Stay logged in after a restart, with a message when the session expired | Done (tried on a phone) |
| Story_004 | Log out | Done |
| Story_005 | App screens closed to visitors | Done |
| Story_006 | Email address must have the form text@domain.tld | Done |
| Story_007 | A message when logging out fails | Done |
| Story_008 | Usable with a screen reader, readable errors | Doing: the TalkBack check is still to be done |
| Story_009 | Test account in the README | Done |

## What changed for the user

- **Email check:** an address like `a@b` is now refused on the login and register screen with "Enter a valid email address.". Before, only an `@` was needed.
- **Logging out:** when logging out fails the user stays logged in and sees "Logging out failed. Try again." (Dutch: "Uitloggen is mislukt. Probeer opnieuw.").
- **Session expired:** a user who was logged in but whose session is gone sees "Your session has expired. Please log in again." (Dutch: "Je sessie is verlopen. Log opnieuw in.") on the login screen.
- **Screen readers:** error messages are announced when they appear (Android and web).

## How to use it

- **Test account:** email `test@gamediscovery.com`, password in `TESTPLAN.md` and the README.
- **Register:** login screen, "Create an account", fill in name, email address and a password of at least 6 characters.
- **Log out:** Settings screen, "Log out".

## Operational notes

- **Accounts** are kept by the hosted Supabase project. Email confirmation is switched off, so a new user is logged in right away. If it is ever switched on, the app shows "Account created. Confirm your email, then log in." and the user must log in after confirming.
- **Settings for the app:** `EXPO_PUBLIC_SUPABASE_URL` and `EXPO_PUBLIC_SUPABASE_PUBLISHABLE_KEY`. Only these public values are used. Never put a secret or service-role key in the app or repository.
- **Session storage:** on the phone in the secure storage (chunks of 1800 characters), on the web in the default browser storage (ADR004).
- **Expiry marker:** the app keeps a small marker `game-discovery-session-marker` on the device. It is set when the user logs in and removed on logout. It lets the app tell a user whose session is gone from a new visitor. Clearing the app data removes it.
- **Builds:** nothing changed for the build. See the project context for the EAS command.

## How it was tested

- 17 Cypress tests in `cypress/e2e/login.cy.ts` passed (TC-01 to TC-07 and TC-36 to TC-45), run by the developer on Windows.
- `npx tsc --noEmit`: no errors in the app code.
- Details per case: `test-results.md` and `TESTPLAN.md`.

## Known limitations and open points

- **OQ-001 (answered):** when the app starts without a connection while a session is stored, the user stays logged in (tried on a phone, TC-46).
- **Tried on a phone (Xiaomi, 27 Dec 2026):** TC-08 (login kept after a restart), TC-46 (restart without connection: the user stays logged in) and TC-48 (an address with a space is refused) passed. **Still to be tried:** TC-47 (TalkBack).
- **No forgot password** (DEC-001). Planned for a later version because it needs an email setup in Supabase.
- **Announced messages work on Android and the web, not on iOS** (CR-001).
- **Liked games are kept in memory only.** They are lost on restart and on logout (planned as an extra).
- **The expired-session case** was tested with the marker, not with a real session that Supabase can no longer refresh.

## Follow-up recommendations

1. Do the manual checks on the phone and write the results in `TESTPLAN.md` (see `test-results.md`).
2. Add the missing comments with story id for `authStorage.native.ts` getItem and setItem (CR-004).
3. Handle the length of `app/(app)/settings.tsx` (CR-009) in work item `settings-and-notifications`.
4. Update the README at the end (features, native features and how to test them, build instructions).

## Changed and new files

- New: `src/utils/validation.ts`, `src/state/useSessionMarkerStore.ts`.
- Changed: `app/login.tsx`, `app/register.tsx`, `app/_layout.tsx`, `app/(app)/_layout.tsx`, `app/(app)/settings.tsx`, `src/services/authService.ts`, `src/services/authStorage.native.ts`, `src/state/useAuthStore.ts`, `src/components/primitives/Text.tsx`, `src/components/primitives/InputField.tsx`, `src/i18n/translations.ts`.
- Tests: `cypress/e2e/login.cy.ts`, `TESTPLAN.md`.
