# Architecture: Game Discovery

> Written by the architecture agent for work item `login-and-account`. It describes the baseline of the whole app, because the other work items build on the same structure. Section 12 was added for work item `settings-and-notifications`. Later work items extend this file.
> Inputs: `.adf/project-context.md` and `.adf/work-items/login-and-account/analysis.md`.
> The app already exists, so this document records the structure that is there and the rules it follows. Nothing here changes the code.

## 1. Purpose and scope

Describe how Game Discovery is built, which decisions are fixed and which risks are known, so that the stories and the implementation of the next work items stay within the same structure.

In scope: the app as a whole (screens, state, data access, storage, platform split) and the parts that `login-and-account` touches. Out of scope: new features, code and design of screens.

## 2. Context

The user opens the app on an Android phone (or in a browser). The app talks to a hosted Supabase project for accounts and the list of games. On the phone it uses the secure storage, a local key-value store and the local notifications of the operating system. See `c4-container.drawio`.

## 3. Building blocks

| Block | Location | Responsibility |
| --- | --- | --- |
| Screens | `app/` | The screens and the routes (expo-router, file based). `login.tsx` and `register.tsx` are public. `(app)/` holds the three tabs and is closed to visitors. |
| Base components | `src/components/primitives/` | Reusable UI parts with Storybook stories. Screens are built from these. |
| App components | `src/components/` | Components for this app, for example `GameCard`. |
| State | `src/state/` | zustand stores: `useAuthStore`, `useGameStore`, `useSettingsStore`. Screens read and change state through these. |
| Services | `src/services/` | All data access and device access: Supabase (auth, games), storage, notifications. No component calls an API directly. |
| Hooks | `src/hooks/` | `useColors` (theme, light and dark) and `useTranslation` (English and Dutch). |
| Texts | `src/i18n/translations.ts` | Every text in English and Dutch. |
| Types | `src/types/` | Shared TypeScript types. |
| Theme | `src/theme.ts` | Colours and other design values. |

Rule of flow: screen → store → service → Supabase or device. A screen never skips the store or the service layer.

## 4. Platform split

Files with the suffix `.native.ts` are used on the phone and the plain `.ts` file is used on the web. This is done for `authStorage`, `settingsStorage` and `notificationService`. Both versions must keep working. Notifications only work on the phone; the web version is a stub.

## 5. Authentication and session (work item `login-and-account`)

- Accounts live in Supabase Auth (INT-AUTH-001). The app never stores a password.
- `src/services/authService.ts` is the only code that talks to Supabase Auth. It turns Supabase errors into text keys, so messages come out in the chosen language.
- `src/state/useAuthStore.ts` holds the user and the state (loading, restoring). On logout it also clears the liked games kept in memory (BR-AUTH-008).
- `app/_layout.tsx` restores the session when the app starts and shows a loading indicator meanwhile (CAP-003).
- `app/(app)/_layout.tsx` redirects a visitor to `/login` (CAP-005, BR-AUTH-009).
- The session is stored in SecureStore on the phone, split in chunks of 1800 characters because one value is limited in size. On the web Supabase uses its own default browser storage (ADR004).

Impacted files for this work item: `app/login.tsx`, `app/register.tsx`, `app/_layout.tsx`, `app/(app)/_layout.tsx`, `src/services/authService.ts`, `src/services/authStorage.ts`, `src/services/authStorage.native.ts`, `src/services/supabaseClient.ts`, `src/state/useAuthStore.ts`, `src/i18n/translations.ts`.

## 6. Constraints and rules

- Keep the folder structure; only add folders.
- Build screens from the base components.
- Everything is typed. No `null`, no `as` without a comment, no `never`.
- No API calls inside components.
- Every text in English and Dutch. Colours from the theme.
- Only the public Supabase URL and publishable key are used in the app. No secret key anywhere.

## 7. Security check (non-negotiables)

| Check | Result |
| --- | --- |
| No secret or service-role key in the app or repository | Met. Only `EXPO_PUBLIC_SUPABASE_URL` and the publishable key are used. `.env` is not committed, `.env.example` holds the public values. |
| Session in secure storage on the phone | Met (ADR004). |
| Passwords never stored by the app | Met. |
| Error messages do not reveal whether an account exists (login) | Met. One message for a wrong email or password. |
| Permission denial handled (notifications) | Belongs to work item `settings-and-notifications`. |

## 8. Risks and technical open points

| ID | Risk or question | Effect |
| --- | --- | --- |
| R-001 | The libraries force `null` in a few places (Supabase, SecureStore, zustand types), which the starter rules forbid. | Small, accepted. Keep it limited to those places. |
| R-002 | A failed logout is not caught, so the user sees no message (analysis AF-AUTH-009). | Gap to fix in a story. |
| R-003 | The email check only looks for `@` (analysis DEC-002). | Gap to fix in a story. |
| R-004 | The daily reminder text is fixed in the language at the time it is scheduled. | Decided: plan the reminder again when the language changes (settings analysis DEC-001). |
| R-005 | `remindersEnabled` can differ from the permission in the operating system. | Decided: check the permission when the Settings screen opens (settings analysis DEC-002). |
| R-006 | Liked games are only kept in memory. | Known limitation, planned as an extra. |
| TQ-001 | Behaviour of a restart without connection while a session is stored (login-and-account analysis OQ-001). | To be tried on the phone. |
| R-007 | Switching the reminder on or off cancels all planned notifications, also a pending test notification (settings analysis DEC-005). | To fix: the reminder gets a fixed identifier. |
| R-008 | `app/(app)/settings.tsx` is long (about 250 lines) and holds profile, appearance, language, reminders and logout. | Split into smaller components if time allows. |
| TQ-002 | Does the app follow a change of the dark mode or language of the phone while it is open (settings analysis OQ-001)? | To be tried on the phone. |
| TQ-003 | Does the daily reminder survive a restart of the phone (settings analysis OQ-002)? | To be tried on the phone. |

## 9. Decisions

| ADR | Decision |
| --- | --- |
| ADR001 | Expo with React Native and expo-router |
| ADR002 | Supabase for accounts and games |
| ADR003 | zustand for state |
| ADR004 | Session storage per platform |
| ADR005 | Settings persisted with zustand persist, platform specific files |
| ADR006 | Local notifications with expo-notifications |

## 10. Diagrams

- `c4-container.drawio`: the app, the web version, Supabase and the device services.

## 11. Traceability

| Analysis | Architecture |
| --- | --- |
| CAP-001 to CAP-004, INT-AUTH-001 | section 5, ADR002 |
| CAP-003, NFR-SEC-001 | section 5, ADR004 |
| CAP-005, BR-AUTH-009 | section 5 |
| NFR-SEC-002 | section 6 and 7 |
| NFR-LOC-001, NFR-USE-001 | section 3 (texts, theme) |
| settings analysis: CAP-001 | section 12.1, section 3 |
| settings analysis: CAP-002 to CAP-004, DEC-004 | section 12.2, ADR005 |
| settings analysis: CAP-005 to CAP-007, DEC-001, DEC-002, DEC-005, INT-SET-001 | section 12.3, ADR006 |
| settings analysis: CAP-008 | section 12.2 |

## 12. Settings and notifications (work item `settings-and-notifications`)

Inputs: `.adf/work-items/settings-and-notifications/analysis.md`. The structure of section 3 and 4 does not change. This section records how the Settings screen works and what the decisions of the analysis change.

### 12.1 Profile name

- `app/(app)/settings.tsx` shows the email address and the name and calls `updateName` in `useAuthStore`, which calls `updateName` in `src/services/authService.ts` (Supabase Auth user data). After saving, the session is read again so the screen shows the stored name.
- Decision DEC-003 (maximum 50 characters): the check is one shared function in `src/utils/validation.ts`, used by the register screen and the Settings screen, so the rule cannot differ. It needs a new text in `translations.ts` in English and Dutch.

### 12.2 Appearance, language and reset (settings takeover)

- `useSettingsStore` holds `themeMode`, `language` and `remindersEnabled`. It is persisted per device under the key `game-discovery-settings` (ADR005, DEC-004). `reset()` restores the defaults and does not touch the name.
- Appearance: `useIsDark()` in `src/hooks/useColors.ts` uses the choice, and for `system` it uses `useColorScheme()` of React Native, the dark mode of the phone. Colours come from `src/theme.ts`.
- Language: `useLanguage()` in `src/hooks/useTranslation.ts` uses the choice. For `system` it reads the locale of the phone (`Intl`), takes Dutch when it starts with `nl` and English otherwise. The locale is read when a screen renders, so the app follows the phone only when it renders again (see TQ-002).
- Reset: the Settings screen cancels the reminder and then calls `reset()`.

### 12.3 Notifications

- `src/services/notificationService.native.ts` (phone) and `src/services/notificationService.ts` (web, a stub with `isNotificationsSupported = false`) have the same functions: `enableDailyReminder`, `disableDailyReminder`, `sendTestNotification`, `openPhoneSettings`.
- The phone version uses expo-notifications (ADR006): an Android channel `daily-reminder`, a handler that shows the notification while the app is open, permission asked at the moment of use, a daily trigger at 18:00 and a test trigger after 5 seconds.
- Changes that follow from the decisions of the analysis:
  - DEC-005: the reminder is planned with a fixed identifier and cancelled by that identifier, so other notifications stay.
  - DEC-001: when the language changes while the reminder is on, the Settings screen (or the store) calls `enableDailyReminder` again with the texts of the new language.
  - DEC-002: a new function `isNotificationPermissionGranted()` in the service, called when the Settings screen opens. If it returns false and the reminder is on, the reminder is switched off and the "blocked" message is shown. The web version returns false.
- Interfaces stay inside the service layer. The screen never calls expo-notifications directly (rule: no API calls in components).

### 12.4 Impacted files

`app/(app)/settings.tsx`, `app/register.tsx`, `src/state/useSettingsStore.ts`, `src/services/notificationService.native.ts`, `src/services/notificationService.ts`, `src/utils/validation.ts`, `src/i18n/translations.ts`, and for tests `cypress/e2e/settings.cy.ts` and `TESTPLAN.md`.
