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
| R-006 | Liked games are only kept in memory. | Solved in work item `discover-and-my-games` (ADR007): the likes are kept per user in Supabase. |
| TQ-001 | Behaviour of a restart without connection while a session is stored (login-and-account analysis OQ-001). | Answered on a phone: the user stays logged in. |
| R-007 | Switching the reminder on or off cancels all planned notifications, also a pending test notification (settings analysis DEC-005). | To fix: the reminder gets a fixed identifier. |
| R-008 | `app/(app)/settings.tsx` is long (about 250 lines) and holds profile, appearance, language, reminders and logout. | Split into smaller components if time allows. |
| TQ-002 | Does the app follow a change of the dark mode or language of the phone while it is open (settings analysis OQ-001)? | Answered on a phone: yes, at once. |
| TQ-003 | Does the daily reminder survive a restart of the phone (settings analysis OQ-002)? | Partly answered: not on a Xiaomi phone after a restart. Mitigation: Story_036. |

## 9. Decisions

| ADR | Decision |
| --- | --- |
| ADR001 | Expo with React Native and expo-router |
| ADR002 | Supabase for accounts and games |
| ADR003 | zustand for state |
| ADR004 | Session storage per platform |
| ADR005 | Settings persisted with zustand persist, platform specific files |
| ADR006 | Local notifications with expo-notifications |
| ADR007 | Likes kept per user in Supabase with row level security |
| ADR008 | One central theme with a checked contrast; detail screen as a hidden tab; hook in `.githooks` |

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
| games analysis: CAP-001 to CAP-006, CAP-008 | section 13 |
| games analysis: CAP-007, INV-GAM-003, DEC-001 to DEC-003, NFR-SEC-002 | section 13, ADR007 |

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
- Story_036 (added after the first phone test): `app/_layout.tsx` plans the reminder again each time the app starts, when the reminder is on and the permission is granted. It uses `enableDailyReminder`, which replaces the reminder with the same identifier, and does not ask for permission. A phone that drops planned notifications after a restart (Xiaomi without Autostart) gets the reminder back as soon as the app is opened.
- Interfaces stay inside the service layer. The screen never calls expo-notifications directly (rule: no API calls in components).

### 12.4 Impacted files

`app/(app)/settings.tsx`, `app/register.tsx`, `src/state/useSettingsStore.ts`, `src/services/notificationService.native.ts`, `src/services/notificationService.ts`, `src/utils/validation.ts`, `src/i18n/translations.ts`, and for tests `cypress/e2e/settings.cy.ts` and `TESTPLAN.md`.

## 13. Discover, My Games and likes per user (work item `discover-and-my-games`)

Inputs: `.adf/work-items/discover-and-my-games/analysis.md`. The building blocks of section 3 stay the same. This section records how the likes are kept per user and what changes in the code.

### 13.1 Data

- The catalogue stays in the table `games` (read only, ADR002).
- New table `liked_games` (`supabase/liked_games.sql`, ADR007): `user_id` (default `auth.uid()`, references `auth.users`, deleted with the user), `game_id` (text, the same as `String(games.id)`), `created_at`. Primary key (`user_id`, `game_id`), so a user cannot like a game twice (INV-GAM-002).
- `game_id` is text and has no foreign key to `games`, so it works whatever the type of `games.id` is. A like of a game that is later removed from the catalogue is not shown (the screens only show games that exist in the catalogue).
- Row level security is on: a user can only read, insert and delete rows with their own `user_id` (INV-GAM-003, NFR-SEC-002). The app never sends a `user_id`; the database fills it in from the session. No secret key is needed (only the publishable key is used).

### 13.2 Code

- `src/services/likedGamesService.ts` (new): `getLikedGameIds()` (newest first), `addLikedGame(id)` (a duplicate counts as success), `removeLikedGame(id)`. All calls to Supabase stay in `src/services` (starter rule).
- `src/state/useGameStore.ts` (changed): `likedGames`, `likesStatus` (`idle`, `loading`, `ready`, `error`), `loadLikes()`, `likeGame()`, `unlikeGame()` and `clear()`. `likeGame` and `unlikeGame` first call the service and only change the list when that worked (DEC-002). `loadLikes()` reads the ids of the likes and the catalogue and joins them in memory, so the cards show the same data as Discover.
- Old answers are ignored: a counter changes at every load and every `clear()`. A request that finishes after a logout does not put anything in the list of the next user (AF-GAM-010).
- `src/state/useAuthStore.ts` (changed): `login`, `register` and `restore` start `loadLikes()`; `logout` calls `clear()` (DEC-003, CAP-007).
- `app/(app)/index.tsx` and `app/(app)/my-games.tsx` (changed): spinner while `likesStatus` is `idle` or `loading`; messages with a live region when saving, undoing or removing fails; My Games shows an error with "Try again" when loading fails; Discover shows all games in that case (BR-GAM-007).
- `src/i18n/translations.ts`: four new texts in English and Dutch.

### 13.3 Risks

| ID | Risk | Effect |
| --- | --- | --- |
| R-009 | The table `liked_games` must be created by hand in Supabase. Without it the app shows the "could not load" and "could not save" messages. | Run `supabase/liked_games.sql` once. Mention it in the README. |
| R-010 | `loadLikes()` also fetches the whole catalogue, so Discover and the store both ask for it. | Acceptable for a small catalogue. Share the result later if the catalogue grows. |
| R-011 | A like needs a connection (DEC-002). | Accepted. |

### 13.4 Impacted files

`supabase/liked_games.sql`, `src/services/likedGamesService.ts`, `src/state/useGameStore.ts`, `src/state/useAuthStore.ts`, `app/(app)/index.tsx`, `app/(app)/my-games.tsx`, `src/i18n/translations.ts`, `cypress/e2e/discover.cy.ts`, `cypress/e2e/login.cy.ts` (TC-45), `TESTPLAN.md`.

## 14. Game details, look and accessibility (work item `game-details-and-accessibility`)

### 14.1 Decisions (ADR008)

- The theme stays in `src/theme.ts`. The `Colors` interface gets two keys, `primary` and `onPrimary`, because the accent colour used for text and the colour of a button background need different values in dark mode. Components never use their own colours (BR-DET-004).
- The detail screen stays the hidden tab `details/[id]` (`href: null`). It gets a back button (`BackButton`) as `headerLeft` and the tabs use `backBehavior="history"`, so back returns to Discover or My Games.
- The pre-commit hook (unit tests only; the type check gives errors in the starter `*.stories.tsx` files) is a normal script in `.githooks/` (switched on with `core.hooksPath`), so no package is needed and it is part of the repository. `.gitattributes` keeps it on LF line endings.

### 14.2 Code

- `src/services/gameService.ts`: new `getGameById(id)` (undefined when the game does not exist, with `withTimeout`), and a shared `toGame` mapper.
- `src/hooks/useGameDetails.ts` (new): loading, ready, notFound, error and `reload`. No service call in the component.
- `app/(app)/details/[id].tsx`: replaces the starter placeholder.
- `src/components/GameCard.tsx`: platforms; card opens the details; accessibility label with title, PEGI and hours.
- `src/components/primitives/Text.tsx` (`isHeading`), `Card.tsx` (`accessibilityLabel`, role button). Existing base components are extended, not replaced.
- `Stack.tsx`, `Row.tsx`, `Divider.tsx`: a comment on each `as keyof typeof styles`.
- `package.json`: scripts `typecheck` and `unit`.

### 14.3 Risks

| ID | Risk | Effect |
| --- | --- | --- |
| R-012 | The hook only works after `git config core.hooksPath .githooks`. | Mentioned in the README. |
| R-013 | A card with an accessibility label hides its inner texts from TalkBack. | The label contains title, PEGI and hours; the full text is on the detail screen. |
| R-014 | The red `error` colour and the red `primary` colour look alike. | The error messages are text, the primary colour is on buttons; acceptable. |

### 14.4 Impacted files

`src/theme.ts`, `src/components/StyledButton.tsx`, `src/components/primitives/{Checkbox,Text,Card,Stack,Row,Divider}.tsx`, `src/components/{GameCard,BackButton}.tsx`, `src/hooks/useGameDetails.ts`, `src/services/gameService.ts`, `app/(app)/{_layout,index,my-games,settings}.tsx`, `app/(app)/details/[id].tsx`, `src/i18n/translations.ts`, `cypress/e2e/{details.cy.ts,unit/*}`, `.githooks/pre-commit`, `.gitattributes`, `package.json`, `TESTPLAN.md`.

### 14.5 Addendum: scrolling details, images and swiping (DEC-006 to DEC-008)

- `GameDetailsSection` (new component) shows "About this game", the full description and three tiles (playing time, platforms, age rating). Discover shows it under the card and buttons (scroll), the detail screen shows it under the image, title and genres. One component, so both look the same.
- `GameImage` (new component): a fixed wide shape (aspect ratio 460:215, at most 180 high so the buttons stay in view on a wide screen; on a phone it is never that high). It shows the image stored in the app (`src/assets/gameImages.ts`, by game id, files in `images/`), else the link from the database, else a coloured block with the first letter. Hidden from the screen reader. The images are in the app, so they also show without internet.
- `SwipeableCard` (new component): wraps the card on Discover with `PanResponder` and `Animated` (no extra package). It only reacts to a mostly horizontal movement, so vertical scrolling works. A swipe calls the same functions as the buttons.
- `Screen` gets `scrollToTopKey`, so the page goes back to the top when the next game is shown.
- Data: new optional column `games.image_url` (text), see `supabase/games_image_url.sql`. `Game.imageUrl` is optional (no `null` in the app). A new game gets a stored image only when it is added to `gameImages.ts`. The existing read rule of `games` covers the column. R-015: the column must exist before the new app is used, because the app asks for it when it loads the games. R-016: a link in `image_url` points to a picture on another website, so it can disappear; the stored image or the coloured block is the fallback. R-017: the stored images are tied to the ids 1, 2 and 3 of the database.
- A swipe cannot be tested well with Cypress, so it is a manual test on the phone (TC-75).

