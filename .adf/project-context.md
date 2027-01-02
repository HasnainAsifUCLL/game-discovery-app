# Project context: Game Discovery

## Business context

**Product:** Game Discovery is a mobile app that helps gamers discover videogames that match their taste, one game at a time. Central idea: *Discover games you'll love. Connect with people who love them too.* The name is a working title.

**Problem:** There are thousands of games on Steam, PlayStation, Xbox and Nintendo. Choosing what to play takes a lot of searching and recommendations are often not personal.

**Target users:** young people who play videogames, casual gamers, experienced gamers who want something new, gamers who want to find people with similar interests, and adults who look for suitable games for their children (PEGI rating).

**Context of the project:** Student project for the course *Mobile Applications* (UCLL, lecturer Mr. Niels Jacobs). Built by one student. The first assignment delivered a PWA (live at https://game-discovery-app-theta.vercel.app). The final assignment delivers a native Android app (.apk) on Toledo, deadline 3 January 2027, 23:59 (CET).

**Further reading:** `IDEA.md` (target audience, roadmap, competitors) and `README.md`.

## Functional context

**In scope (final app):**
- Login, registration and logout with email and password. All screens except login and register require a logged-in user. The session is restored when the app restarts.
- Discover: one game at a time with Skip and Like (buttons and swiping), a message after Skip or Like with Undo, an empty state when all games are shown, an age limit and a genre filter, and recommendations from the likes with the reason on the card. A detail screen shows images, platforms, the full description, the PEGI rating and the playing time. The likes are stored per user in the database.
- My Games: the liked games, with a Remove button.
- Profile: initials or profile picture, name, email, statistics (games liked, favourite genre, highest PEGI) and the last liked games. Settings opens from the profile.
- Who the games are for: games for myself or for a child of a chosen age (3 to 17), asked at the start and changeable from Discover and the profile. It sets the age limit.
- Settings: name, appearance (system, light, dark), language (system, English, Dutch), age limit, reset settings, logout.
- Two native features: settings takeover (the app follows the phone's dark mode and language) and the profile picture with the camera or the gallery (`expo-image-picker`).

**Out of scope:** People, Chats, collections inside My Games, recommendations from tags and playing time, screenshots and gameplay per game, forgot-password, notifications, iOS.

**Known limitations:**
- The age limit, the answer to the question who the games are for, and the profile picture are kept on the phone, not in the account.
- The recommendations only look at the genres of the liked games.
- The catalogue is a Supabase table `games` filled by the developer. An external source may replace it later.

## Technical context

**Stack:** Expo SDK 52, React Native 0.76, React 18, TypeScript, expo-router (file-based routing), zustand (state), Supabase (database and authentication), react-native-svg (icons), expo-secure-store, expo-sqlite, expo-image-picker, expo-file-system. Web target through react-native-web (the PWA). Storybook for the UI primitives, Cypress for end-to-end tests.

**Architecture:**
- `app/`: screens and routing. `(app)` holds the three tabs (My Games, Discover, Profile). `settings.tsx`, `setup.tsx` and `details/[id].tsx` are hidden tab routes. `login.tsx` and `register.tsx` are outside the tabs. The tab layout redirects to login when the user is not authenticated.
- `src/components/primitives/`: base components (Text, Card, Badge, Radio, Checkbox, Icon, ...) with Storybook stories. UI is built from these.
- `src/services/`: all data access (Supabase, auth, storage). No API calls in components.
- `src/state/`: zustand stores (`useAuthStore`, `useGameStore`, `useSettingsStore`, `usePhotoStore`, ...).
- `src/hooks/`: `useColors` (theme) and `useTranslation` (English and Dutch, `src/i18n/translations.ts`).
- Platform-specific files use the `.native.ts` suffix (`authStorage`, `settingsStorage`); the plain `.ts` file is the web version.

**Data and authentication:** Supabase project with a `games` table. Authentication through Supabase Auth (email and password, email confirmation off). The session is persisted: in SecureStore on the phone, in the browser storage on the web. Settings are persisted with zustand persist (expo-sqlite key-value store on the phone, localStorage on the web).

**Development conventions (from the course starter):**
- Keep the folder structure; only add folders.
- The UI is built from the base components in `src/components/primitives`.
- Everything is typed. No `null`, no `as` without a comment, no `never`.
- No API calls in components; they go through `src/services`.
- All texts exist in English and Dutch.
- Do not expose secrets: only the public Supabase URL and publishable key are used (`EXPO_PUBLIC_SUPABASE_URL`, `EXPO_PUBLIC_SUPABASE_PUBLISHABLE_KEY`; `.env` is not committed). Never use a secret or service-role key.

**Build and release:** Android APK built in the cloud with EAS (`npx eas-cli build --platform android --profile preview`). Android package `be.ucll.gamediscovery`, Expo owner `hasnainasif`. The Supabase values for cloud builds are set as EAS environment variables. Versioning follows semantic versioning with release notes. The web version is built with `npx expo export -p web` and deployed from `main` on Vercel.

**Testing:**
- `TESTPLAN.md` contains 93 test cases (numbered TC-01 to TC-93), each marked with where it is tested (web, phone, both) and whether Cypress covers it. The test account is described there.
- Cypress end-to-end tests in `cypress/e2e` (67 tests) run against `http://localhost:8081` (`npm run web` first).
- Manual tests on the phone for tab icons, persistent login, following the phone's dark mode and language, and the profile picture (TC-93).
- 21 unit tests in `cypress/e2e/unit` (no web server needed).

**Security and privacy:** no passwords in chat or code, session tokens in SecureStore, secrets never committed.

**Constraints:** one developer, deadline 3 January 2027, no budget (free tiers of Expo, Supabase and Vercel), Expo Go from the store only supports the latest SDK while the project uses SDK 52; test through the web and the APK.
