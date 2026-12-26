# Architecture: Game Discovery

> Written by the architecture agent for work item `login-and-account`. It describes the baseline of the whole app, because the other work items build on the same structure. Later work items extend this file.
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
| R-004 | The daily reminder text is fixed in the language at the time it is scheduled, and scheduling again cancels all scheduled notifications. | For work item `settings-and-notifications`. |
| R-005 | `remindersEnabled` can differ from the permission in the operating system. | For work item `settings-and-notifications`. |
| R-006 | Liked games are only kept in memory. | Known limitation, planned as an extra. |
| TQ-001 | Behaviour of a restart without connection while a session is stored (analysis OQ-001). | To be tried on the phone. |

## 9. Decisions

| ADR | Decision |
| --- | --- |
| ADR001 | Expo with React Native and expo-router |
| ADR002 | Supabase for accounts and games |
| ADR003 | zustand for state |
| ADR004 | Session storage per platform |
| ADR005 | Settings persisted with zustand persist, platform specific files |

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
