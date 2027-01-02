# Architecture: Game Discovery

> Work item `login-and-account`. It describes the baseline of the whole app, because the other work items build on the same structure. Section 12 was added for work item `settings-and-profile`. Later work items extend this file.
> Inputs: `.adf/project-context.md` and `.adf/work-items/login-and-account/analysis.md`.
> The app already exists, so this document records the structure that is there and the rules it follows. Nothing here changes the code.

## 1. Purpose and scope

Describe how Game Discovery is built, which decisions are fixed and which risks are known, so that the stories and the implementation of the next work items stay within the same structure.

In scope: the app as a whole (screens, state, data access, storage, platform split) and the parts that `login-and-account` touches. Out of scope: new features, code and design of screens.

## 2. Context

The user opens the app on an Android phone (or in a browser). The app talks to a hosted Supabase project for accounts and the list of games. On the phone it uses the secure storage, and a local key-value store. See `c4-container.drawio`.

## 3. Building blocks

| Block | Location | Responsibility |
| --- | --- | --- |
| Screens | `app/` | The screens and the routes (expo-router, file based). `login.tsx` and `register.tsx` are public. `(app)/` holds the three tabs and is closed to visitors. |
| Base components | `src/components/primitives/` | Reusable UI parts with Storybook stories. Screens are built from these. |
| App components | `src/components/` | Components for this app, for example `GameCard`. |
| State | `src/state/` | zustand stores: `useAuthStore`, `useGameStore`, `useSettingsStore`. Screens read and change state through these. |
| Services | `src/services/` | All data access and device access: Supabase (auth, games), storage. No component calls an API directly. |
| Hooks | `src/hooks/` | `useColors` (theme, light and dark) and `useTranslation` (English and Dutch). |
| Texts | `src/i18n/translations.ts` | Every text in English and Dutch. |
| Types | `src/types/` | Shared TypeScript types. |
| Theme | `src/theme.ts` | Colours and other design values. |

Rule of flow: screen → store → service → Supabase or device. A screen never skips the store or the service layer.

## 4. Platform split

Files with the suffix `.native.ts` are used on the phone and the plain `.ts` file is used on the web. This is done for `authStorage` and `settingsStorage`. Both versions must keep working.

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

## 8. Risks and technical open points

| ID | Risk or question | Effect |
| --- | --- | --- |
| R-001 | The libraries force `null` in a few places (Supabase, SecureStore, zustand types), which the starter rules forbid. | Small, accepted. Keep it limited to those places. |
| R-002 | A failed logout is not caught, so the user sees no message (analysis AF-AUTH-009). | Gap to fix in a story. |
| R-003 | The email check only looks for `@` (analysis DEC-002). | Gap to fix in a story. |
| R-004 | Liked games are only kept in memory. | Solved in work item `discover-and-my-games` (ADR006): the likes are kept per user in Supabase. |
| TQ-001 | Behaviour of a restart without connection while a session is stored (login-and-account analysis OQ-001). | Answered on a phone: the user stays logged in. |
| R-005 | `app/(app)/settings.tsx` is long (about 250 lines) and holds profile, appearance, language, the age limit and logout. | Split into smaller components if time allows. |
| TQ-002 | Does the app follow a change of the dark mode or language of the phone while it is open (settings analysis OQ-001)? | Answered on a phone: yes, at once. |

## 9. Decisions

| ADR | Decision |
| --- | --- |
| ADR001 | Expo with React Native and expo-router |
| ADR002 | Supabase for accounts and games |
| ADR003 | zustand for state |
| ADR004 | Session storage per platform |
| ADR005 | Settings persisted with zustand persist, platform specific files |
| ADR006 | Likes kept per user in Supabase with row level security |
| ADR007 | One central theme with a checked contrast; detail screen as a hidden tab; hook in `.githooks` |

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
| settings analysis: CAP-002 to CAP-004, DEC-002 | section 12.2, ADR005 |
| settings analysis: CAP-005 | section 12.2 |
| games analysis: CAP-001 to CAP-006, CAP-008 | section 13 |
| games analysis: CAP-007, INV-GAM-003, DEC-001 to DEC-003, NFR-SEC-002 | section 13, ADR006 |

## 12. Settings and profile (work item `settings-and-profile`)

Inputs: `.adf/work-items/settings-and-profile/analysis.md`. The structure of section 3 and 4 does not change. This section records how the Settings screen works and what the decisions of the analysis change.

### 12.1 Profile name

- `app/(app)/settings.tsx` shows the email address and the name and calls `updateName` in `useAuthStore`, which calls `updateName` in `src/services/authService.ts` (Supabase Auth user data). After saving, the session is read again so the screen shows the stored name.
- Decision DEC-001 (maximum 50 characters): the check is one shared function in `src/utils/validation.ts`, used by the register screen and the Settings screen, so the rule cannot differ. It needs a new text in `translations.ts` in English and Dutch.

### 12.2 Appearance, language and reset (settings takeover)

- `useSettingsStore` holds `themeMode` and `language` (and later `maxPegi`, section 15). It is persisted per device under the key `game-discovery-settings` (ADR005, DEC-002). `reset()` restores the defaults and does not touch the name.
- Appearance: `useIsDark()` in `src/hooks/useColors.ts` uses the choice, and for `system` it uses `useColorScheme()` of React Native, the dark mode of the phone. Colours come from `src/theme.ts`.
- Language: `useLanguage()` in `src/hooks/useTranslation.ts` uses the choice. For `system` it reads the locale of the phone (`Intl`), takes Dutch when it starts with `nl` and English otherwise. The locale is read when a screen renders, so the app follows the phone only when it renders again (see TQ-002).
- Reset: the Settings screen calls `reset()`.

### 12.3 Impacted files

`app/(app)/settings.tsx`, `app/register.tsx`, `src/state/useSettingsStore.ts`, `src/utils/validation.ts`, `src/i18n/translations.ts`, and for tests `cypress/e2e/settings.cy.ts` and `TESTPLAN.md`.

## 13. Discover, My Games and likes per user (work item `discover-and-my-games`)

Inputs: `.adf/work-items/discover-and-my-games/analysis.md`. The building blocks of section 3 stay the same. This section records how the likes are kept per user and what changes in the code.

### 13.1 Data

- The catalogue stays in the table `games` (read only, ADR002).
- New table `liked_games` (ADR006): `user_id` (default `auth.uid()`, references `auth.users`, deleted with the user), `game_id` (text, the same as `String(games.id)`), `created_at`. Primary key (`user_id`, `game_id`), so a user cannot like a game twice (INV-GAM-002).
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
| R-006 | The table `liked_games` must be created by hand in Supabase. Without it the app shows the "could not load" and "could not save" messages. | Create the table once by hand in the Supabase SQL editor. |
| R-007 | `loadLikes()` also fetches the whole catalogue, so Discover and the store both ask for it. | Acceptable for a small catalogue. Share the result later if the catalogue grows. |
| R-008 | A like needs a connection (DEC-002). | Accepted. |

### 13.4 Impacted files

`src/services/likedGamesService.ts`, `src/state/useGameStore.ts`, `src/state/useAuthStore.ts`, `app/(app)/index.tsx`, `app/(app)/my-games.tsx`, `src/i18n/translations.ts`, `cypress/e2e/discover.cy.ts`, `cypress/e2e/login.cy.ts` (TC-40), `TESTPLAN.md`.

## 14. Game details, look and accessibility (work item `game-details-and-accessibility`)

### 14.1 Decisions (ADR007)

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
| R-009 | The hook only works after `git config core.hooksPath .githooks`. | Mentioned in the README. |
| R-010 | A card with an accessibility label hides its inner texts from TalkBack. | The label contains title, PEGI and hours; the full text is on the detail screen. |
| R-011 | The red `error` colour and the red `primary` colour look alike. | The error messages are text, the primary colour is on buttons; acceptable. |

### 14.4 Impacted files

`src/theme.ts`, `src/components/StyledButton.tsx`, `src/components/primitives/{Checkbox,Text,Card,Stack,Row,Divider}.tsx`, `src/components/{GameCard,BackButton}.tsx`, `src/hooks/useGameDetails.ts`, `src/services/gameService.ts`, `app/(app)/{_layout,index,my-games,settings}.tsx`, `app/(app)/details/[id].tsx`, `src/i18n/translations.ts`, `cypress/e2e/{details.cy.ts,unit/*}`, `.githooks/pre-commit`, `.gitattributes`, `package.json`, `TESTPLAN.md`.

### 14.5 Addendum: scrolling details, images and swiping (DEC-006 to DEC-008)

- `GameDetailsSection` (new component) shows "About this game", the full description and three tiles (playing time, platforms, age rating). Discover shows it under the card and buttons (scroll), the detail screen shows it under the image, title and genres. One component, so both look the same.
- `GameImage` (new component): a fixed wide shape (aspect ratio 460:215, at most 180 high so the buttons stay in view on a wide screen; on a phone it is never that high). It shows the image stored in the app (`src/assets/gameImages.ts`, by game id, files in `images/`), else the link from the database, else a coloured block with the first letter. Hidden from the screen reader. The images are in the app, so they also show without internet.
- `SwipeableCard` (new component): wraps the card on Discover with `PanResponder` and `Animated` (no extra package). It only reacts to a mostly horizontal movement, so vertical scrolling works. A swipe calls the same functions as the buttons.
- `Screen` gets `scrollToTopKey`, so the page goes back to the top when the next game is shown.
- Data: new optional column `games.image_url` (text), added by hand in the Supabase SQL editor. `Game.imageUrl` is optional (no `null` in the app). A new game gets a stored image only when it is added to `gameImages.ts`. The existing read rule of `games` covers the column. R-012: the column must exist before the new app is used, because the app asks for it when it loads the games. R-013: a link in `image_url` points to a picture on another website, so it can disappear; the stored image or the coloured block is the fallback. R-014: the stored images are tied to the ids 1, 2 and 3 of the database.
- A swipe cannot be tested well with Cypress, so it is a manual test on the phone (TC-64).

## 15. More games and preferences (work item `more-games-and-preferences`)

### 15.1 Decisions

- The age limit (`maxPegi`) lives in the existing settings store and is kept on the phone like the dark mode and the language. No new table and no new service. Reason: simpler and no extra SQL; the downside is that it is not shared between phones, which is acceptable for this course.
- Favourite genres chosen by hand (Settings and again on Discover) were built first and removed: it was confusing to choose genres in two places. Discover learns from the likes instead, like other apps do.
- The filter rules are a pure function `filterGames` in `src/utils/gameFilter.ts`, so they have unit tests and Discover only calls them. The genre buttons on Discover are built from the games that are loaded, so they are always right.
- The recommendation rule is a pure function `rankGames` in `src/utils/recommendations.ts`: the score of a game is the sum, over its genres, of the number of liked games with that genre; a stable sort puts the highest score first, and the reason is the newest liked game that shares a genre. Discover ranks again after every like. Skipped games are remembered by id until "Start over", so a skipped game does not come back.
- Dutch texts: the genre names come from a fixed list in `src/utils/gameText.ts` (an unknown genre keeps its own name). The Dutch description is the optional column `games.description_nl`, added by hand in the Supabase SQL editor; `getDescription` falls back to the English text. No SQL file is kept in the project.
- The image of a game is shown whole, in its own shape (ratio 0.9 to 2.1), to the edges of the card. A blurred copy behind it and a title band over the image were tried and removed (see the development summary).

### 15.2 Code

- New: `src/utils/gameFilter.ts`, `src/utils/recommendations.ts`, `src/utils/gameText.ts`, `src/components/ChoiceChips.tsx`, `src/components/GameHero.tsx`.
- Changed: `useSettingsStore`, `app/(app)/settings.tsx`, `app/(app)/index.tsx`, `GameImage`, `GameCard`, `GameDetailsSection`, `app/(app)/details/[id].tsx`, `Card` (`flush`), `Radio` (`aria-checked`), `gameImages.ts` (key is the title), `gameService.ts` and `types/game.ts` (`descriptionNl`), `translations.ts`, `cypress.config.js` (window 1000 x 800).
- Data: twelve new rows in `games` (ids 4 to 15) and the new column `description_nl`, added by hand in the Supabase SQL editor.

### 15.3 Risks

| ID | Risk | Effect |
| --- | --- | --- |
| R-015 | A genre that is new in the database has no Dutch name in `gameText.ts`. | It shows with its own (English) name in the Dutch app. |
| R-016 | The age limit belongs to the phone, not to the account. | Another user on the same phone sees the same limit. Same as dark mode and language. |
| R-017 | An image is linked by the title. A game that is renamed in the database loses its stored image. | It shows the coloured block until `gameImages.ts` is changed. |
| R-018 | The app asks for the column `description_nl` when it loads the games. If the column does not exist in Supabase, no game loads. | The column must be added before the new app is used (it exists now). A missing text for one game only falls back to English. |
| R-019 | The recommendations only use the genres of the liked games. | With few likes the order hardly changes. Accepted. |

## 16. Profile and who the games are for (work item `profile-and-setup`)

### 16.1 Decisions

- The statistics are a pure function `getProfileStats` in `src/utils/profileStats.ts`, calculated from the liked games that are already in `useGameStore`. No new table and no new service, so no extra SQL. The initials of the name come from `getInitials` in the same file.
- Navigation: three tabs (Discover, My Games, Profile). Settings and the question are routes inside the tab navigator with `href: null`, so they are not in the tab bar, and a `BackButton` brings the user back. Settings is opened from the profile.
- Who the games are for is stored in the existing settings store as `audience` and `childAge`, next to `setupDone` and the age limit (`maxPegi`). `completeSetup` sets all of them: for a child the age limit is `pegiForAge(age)` (a pure function in `gameFilter.ts`), for myself it is PEGI 18. `reset` leaves them alone.
- The same component `SetupChoice` is the first question (shown by `AppLayout` instead of the tabs while `setupDone` is false) and the screen that Discover and the profile open later (route `setup`). One component, so both look the same.
- The age is chosen with a minus and a plus button, not a slider: no extra native package, and it is easy to test and to use with a screen reader.
- The settings are read synchronously (web: `localStorage`, phone: `expo-sqlite` key-value store), so a user who answered before does not see the question flash.
- The profile picture (native feature: camera and gallery) uses `expo-image-picker` through `photoService.ts`. The uri of the picture is kept on the phone by user id in `usePhotoStore` (own key, same storage as the settings). No upload and no database column; a picture that cannot be shown falls back to the initials. The plugin in `app.json` gives the texts of the permissions and leaves out the microphone.
- Cypress writes `setupDone` in the settings of the browser before each test (`cypress/support/e2e.ts`); only `setup.cy.ts` switches that off. `cy.openSettings()` goes to Settings through the profile.

### 16.2 Code

- New: `src/services/photoService.ts`, `src/state/usePhotoStore.ts`, `src/components/ProfileAvatar.tsx`, `src/utils/profileStats.ts`, `src/components/SetupChoice.tsx`, `src/components/RowLink.tsx`, `src/components/AudienceChip.tsx`, `app/(app)/profile.tsx`, `app/(app)/setup.tsx`, `cypress/e2e/profile.cy.ts`, `cypress/e2e/setup.cy.ts`, `cypress/e2e/unit/profileStats.cy.ts`.
- Changed: `useSettingsStore` (`setupDone`, `audience`, `childAge`, `completeSetup`), `app/(app)/_layout.tsx`, `app/(app)/settings.tsx`, `app/(app)/index.tsx` (the button at the top), `gameFilter.ts` (`pegiForAge` and the age limits), `Icon` (`user`), `translations.ts`, `cypress/support/commands.ts` and `e2e.ts`, and the tests that opened the tab Settings.

### 16.3 Risks

| ID | Risk | Effect |
| --- | --- | --- |
| R-020 | The answer belongs to the phone, not to the account. | A second user on the same phone is not asked and has the same age limit. Same as the age limit, dark mode and language. Accepted. |
| R-021 | A phone that already had the app has no `setupDone`. | The question is shown once after the update. Accepted. |
| R-022 | The age limit in Settings can be changed by hand after the question. | The profile still shows the last answer. Accepted. |
| R-023 | The picture is a file in the cache of the app and is not uploaded. | The system or the user can clear it, and another phone does not have it. The initials show instead. Accepted. |
