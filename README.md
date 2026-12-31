<a id="readme-top"></a>

<!-- PROJECT SHIELDS -->
[![Contributors][contributors-shield]][contributors-url]
[![Forks][forks-shield]][forks-url]
[![Stargazers][stars-shield]][stars-url]



<!-- PROJECT LOGO -->
<br />
<div align="center">
  <a href="https://github.com/HasnainAsifUCLL/game-discovery-app">
    <img src="public/icons/icon-192.png" alt="Game Discovery logo" height="80">
  </a>

<h3 align="center">Game Discovery</h3>

  <p align="center">
    Discover games you'll love.
    <br />
    <em>"Game Discovery" is a working title and the name is subject to change.</em>
    <br />
    <br />
    <a href="https://github.com/HasnainAsifUCLL/game-discovery-app"><strong>View the repo »</strong></a>
    &middot;
    <a href="https://game-discovery-app-theta.vercel.app"><strong>Live PWA »</strong></a>
  </p>
</div>



<!-- TABLE OF CONTENTS -->
<details>
  <summary>Table of Contents</summary>
  <ol>
    <li>
      <a href="#about-the-project">About The Project</a>
      <ul>
        <li><a href="#built-with">Built With</a></li>
      </ul>
    </li>
    <li>
      <a href="#getting-started">Getting Started</a>
      <ul>
        <li><a href="#prerequisites">Prerequisites</a></li>
        <li><a href="#installation">Installation</a></li>
      </ul>
    </li>
    <li><a href="#native-features-and-how-to-test-them">Native features and how to test them</a></li>
    <li><a href="#usage">Usage</a></li>
    <li><a href="#testing">Testing</a></li>
    <li><a href="#working-with-adf-and-agents">Working with ADF and agents</a></li>
    <li><a href="#project-structure">Project Structure</a></li>
    <li><a href="#personas">Personas</a></li>
    <li><a href="#roadmap">Roadmap</a></li>
    <li><a href="#release-notes">Release notes</a></li>
    <li><a href="#known-limits">Known limits</a></li>
    <li><a href="#contact">Contact</a></li>
    <li><a href="#acknowledgments">Acknowledgments</a></li>
  </ol>
</details>



<!-- ABOUT THE PROJECT -->
## About The Project

**Game Discovery** helps gamers discover new videogames that match their interests, one game at a time, and is meant to grow into a platform that also connects gamers with a similar taste.

It is an **Android app** (version 1.0.0, package `be.ucll.gamediscovery`) built for the *Mobile Applications* course at UCLL. This is the final assignment; the first assignment was a PWA, which is still online at https://game-discovery-app-theta.vercel.app.

**GitHub:** https://github.com/HasnainAsifUCLL/game-discovery-app

### Test login

Use this account on the login screen (or choose *Create an account* to register your own):

- Email: `test@gamediscovery.com`
- Password: `test1234`

### What the app does

| Screen | File | Description |
|--------|------|-------------|
| Login / Register | `app/login.tsx`, `app/register.tsx` | Log in or create an account. The login is kept after a restart, also without internet |
| Discover | `app/(app)/index.tsx` | One game at a time with its image, genres, title, PEGI rating and playing time. The button "Genre" opens a list of genres that filters the games, and games above the age limit from Settings are hidden. After every like the games that fit your likes come first, and the card says why ("Because you liked ..."). A button at the top says who the games are for ("For myself" or "For my child") and opens the question again. Like or skip with the buttons or by swiping the card (right = like, left = skip); "Undo" takes back the last like or skip. Scroll down for the full description, playing time, platforms and age rating. A badge shows if the database is online |
| My Games | `app/(app)/my-games.tsx` | The games you liked, newest first, with a Remove button. Press a card for the detail screen |
| Game details | `app/(app)/details/[id].tsx` | Image, title, genres, full description and the tiles for playing time, platforms and age rating, with a Back button |
| Profile | `app/(app)/profile.tsx` | Your initials, name and email, three statistics (games liked, favourite genre, highest PEGI), the two games you liked last, who the games are for (opens the question) and the way to Settings |
| Who the games are for | `app/(app)/setup.tsx`, `src/components/SetupChoice.tsx` | Asked at the first login and opened again from Discover or the profile: for myself (all games) or for a child of 3 to 17 years (the matching PEGI) |
| Settings | `app/(app)/settings.tsx` | Opened from the profile. Your name, appearance (light, dark or the same as the phone), language (English, Dutch or the same as the phone), the age limit for games, *Reset settings* and *Log out* |

**Data:** the 15 games (PEGI 3 to 18) come from a hosted Supabase project (table `games`, with an English and a Dutch description per game). The games you like are stored per user in the table `liked_games` with row level security, so they stay after a restart and nobody else can see them. The app needs an internet connection to load games and to save a like.

**Look:** a red and navy theme in light and dark mode. Every text and background pair has a contrast of at least 4.5:1. All colours are in `src/theme.ts`.

**Accessibility:** screen titles are headings, game cards are read out with title, PEGI rating and playing time, buttons are at least 44 points high, messages after an action are announced, and every action that can be done by swiping can also be done with a button. The app is available in English and Dutch.

📄 **App idea:** see [IDEA.md](IDEA.md) for the target audience, roadmap and competitors.

<p align="right">(<a href="#readme-top">back to top</a>)</p>



### Built With

* [![Expo][Expo-badge]][Expo-url]
* [![React Native][ReactNative-badge]][ReactNative-url]
* [![React][React-badge]][React-url]
* [![TypeScript][TypeScript-badge]][TypeScript-url]
* [![Expo Router][ExpoRouter-badge]][ExpoRouter-url]
* [![Supabase][Supabase-badge]][Supabase-url]
* Zustand (state), expo-secure-store (login), Cypress (tests)
* [![Vercel][Vercel-badge]][Vercel-url]

<p align="right">(<a href="#readme-top">back to top</a>)</p>



<!-- GETTING STARTED -->
## Getting Started

### Prerequisites

* [Node.js](https://nodejs.org/) (LTS) with npm
* An Android phone to install the APK (the app is tested on Android only)

### Install the app on a phone

The APK is uploaded on Toledo. Download it on the phone, open it and allow installing from this source when the phone asks. Then log in with the test account above.

To build the APK yourself (an Expo account is needed):

```sh
npx eas-cli build --platform android --profile preview
```

The `preview` profile in `eas.json` builds an APK. The build runs on the servers of Expo and takes about 10 to 20 minutes. The public Supabase values are set as environment variables of the `preview` build in EAS.

### Run the code

1. Clone the repo
   ```sh
   git clone https://github.com/HasnainAsifUCLL/game-discovery-app.git
   cd game-discovery-app
   ```
2. Install the npm packages
   ```sh
   npm install
   ```
3. Create a `.env` file from the example (it already contains the Supabase project URL and the public publishable key)
   ```sh
   cp .env.example .env
   ```
   On Windows: `copy .env.example .env`
4. Start the web version (http://localhost:8081)
   ```sh
   npm run web
   ```

<p align="right">(<a href="#readme-top">back to top</a>)</p>



<!-- NATIVE FEATURES -->
## Native features and how to test them

The app uses two native features of the phone: it follows the settings of the phone (dark mode and language), and the profile picture uses the camera and the gallery. Test them on the phone with the APK.

### 1. The app follows the settings of the phone (dark mode and language)

By default *Appearance* and *Language* are set to **Same as my phone**.

How to test:
1. Open the app, go to **Profile** and press **Settings**. Check that Appearance and Language show *Same as my phone*.
2. Without closing the app, switch the phone to dark mode (or the other way round). The app changes at once.
3. Change the language of the phone between English and Dutch. The app changes at once.
4. Choose *Light*, *Dark*, *English* or *Nederlands* in Settings: the app now uses your choice. Press **Reset settings** to go back to the phone.

### 2. Profile picture with the camera or the gallery

The profile picture uses the camera and the photos of the phone (`expo-image-picker`). The picture stays on the phone, it is not uploaded.

How to test:
1. Open the tab **Profile** and press **Change photo**.
2. Press **Take a photo**, allow the camera, take a photo and confirm. The round picture now shows your photo instead of your initials.
3. Press **Change photo** and **Choose from gallery**, choose a picture and confirm.
4. Close the app and open it again. The picture is still there.
5. Press **Change photo** and **Remove photo**. The initials are back.
6. Refuse the permission for the camera: a message is shown and nothing changes.

The login is also stored on the phone in secure storage (`expo-secure-store`), not in plain text.

<p align="right">(<a href="#readme-top">back to top</a>)</p>



<!-- USAGE -->
## Usage

| Command | What it does |
|---------|--------------|
| `npm start` | Starts the Expo dev server. Press `w` for web |
| `npm run web` | Starts the dev server and opens the web version (http://localhost:8081) |
| `npm run tunnel` | Starts the dev server through a tunnel (when your phone is not on the same network) |
| `npm run typecheck` | Checks the TypeScript types (without the starter Storybook files) |
| `npm run unit` | Runs the unit tests with Cypress (no web server needed) |
| `npm run cypress:open` | Opens the Cypress test runner |
| `npm run cypress:run` | Runs all Cypress tests headless (web server needed) |
| `npm run storybook` | Starts Storybook on http://localhost:6006 to browse the UI components |
| `npm run build-storybook` | Builds a static Storybook into `storybook-static/` |

> The Expo Go app from the store only supports the latest SDK and this project uses Expo SDK 52 (from the starter code), so test on the phone with the APK.

**Web build (the PWA of the first assignment):**
```sh
npx expo export -p web
```
The output is written to `dist/` and is hosted on Vercel (branch `main`).

<p align="right">(<a href="#readme-top">back to top</a>)</p>



<!-- TESTING -->
## Testing

* **Test plan:** [TESTPLAN.md](TESTPLAN.md) has step-by-step validation criteria for every feature (TC-01 to TC-95), with where to test (web, phone) and what should happen.
* **End-to-end tests (Cypress):** `cypress/e2e` has 67 tests (login, Discover and My Games, game details, settings, profile, who the games are for, preferences and recommendations, navigation). Start `npm run web` in one terminal and run `npx cypress run` in another.
* **Unit tests (Cypress):** `cypress/e2e/unit` has 16 tests for the email and name checks, the time limit of requests, the age and genre filter, the recommendations and the Dutch texts. Run `npm run unit`.
* **Before every commit:** a pre-commit hook runs the unit tests. Switch it on once with `git config core.hooksPath .githooks`.
* **Phone tests:** the cases marked *Phone* in the test plan are done by hand on an Android phone. The results are in the `test-results.md` files in `.adf/work-items/`.

<p align="right">(<a href="#readme-top">back to top</a>)</p>



<!-- ADF -->
## Working with ADF and agents

The project is built with the ADF method (analysis, architecture, stories, development, review, test, documentation).

* `.adf/` holds the project context, the architecture (`.adf/architecture/architecture.md`, with ADR001 to ADR007) and one folder per work item in `.adf/work-items/`: `login-and-account`, `settings-and-profile`, `discover-and-my-games` and `game-details-and-accessibility`. Each has requirements, analysis, stories, a development summary, a code review, test results and documentation.
* `.github/agents/` holds the agents of the course (`adf-*.agent.md`) and three own agents: `features.agent.md` (writes the stories), `develop.agent.md` (builds them with the development guidelines) and `test.agent.md` (writes and runs the tests).

<p align="right">(<a href="#readme-top">back to top</a>)</p>



<!-- PROJECT STRUCTURE -->
## Project Structure

```
app/                  # Screens & routing (expo-router, file-based)
  (app)/              # Discover, My Games and Profile in the tab bar, and Settings, the question and the game details
src/
  assets/             # Links between a game and its stored image
  components/         # App components (GameCard, GameImage, GameDetailsSection, SwipeableCard, ...)
    primitives/       # Reusable UI primitives + Storybook stories
  hooks/              # useColors, useTranslation, useGameDetails
  i18n/               # English and Dutch texts
  services/           # Data access (Supabase) and storage, no API calls in components
  state/              # Zustand stores
  types/              # TypeScript types
  utils/              # Pure checks (validation)
  theme.ts            # Colours (light and dark)
images/               # Images of the games
cypress/              # End-to-end tests and unit tests
.adf/                 # ADF: context, architecture and work items
.github/agents/       # Agents (course agents and own agents)
.githooks/            # Pre-commit hook
public/               # PWA files (manifest, service worker, icons)
```

<p align="right">(<a href="#readme-top">back to top</a>)</p>



<!-- PERSONAS -->
## Personas

These personas are fictional. They are based on the target audience in [IDEA.md](IDEA.md).

**Sam, 17, casual gamer.** Sam plays on the console and the phone, mostly games friends talk about. Sam does not know what to play next and does not want to search for hours. With Game Discovery, Sam sees one game at a time, taps Like or Skip and builds a list of games to try.

**Noor, 29, experienced gamer.** Noor has played hundreds of games and is tired of the same popular titles. Noor wants something new that fits their taste and likes to keep a personal list. With Game Discovery, Noor finds less obvious games and keeps the liked ones in My Games.

**Peter, 42, parent.** Peter wants to find a suitable game for his 10-year-old son and checks the PEGI rating first. With Game Discovery, Peter sees the PEGI rating on every game and can choose what fits. Games for children are planned for a later version.

<p align="right">(<a href="#readme-top">back to top</a>)</p>



<!-- ROADMAP -->
## Roadmap

Done:

- [x] Discover screen: one game at a time, with Skip and Like buttons and swiping (done)
- [x] My Games screen: the games you liked, with a Remove button (done)
- [x] Likes stored per user in the database (done)
- [x] Login, registration and logout (done)
- [x] Settings: profile name, appearance, language, age limit and reset (done)
- [x] Profile tab with initials, statistics (games liked, favourite genre, highest PEGI) and the last liked games; Settings opens from the profile (done)
- [x] Profile picture: take a photo with the camera or choose one from the gallery, and remove it again (done)
- [x] Who the games are for: games for myself or for a child of a chosen age, asked at the start and changeable from Discover and the profile; sets the age limit (done)
- [x] 15 games with images, an age limit and a genre filter on Discover (done)
- [x] Recommendations from your likes, with the reason on the card (done)
- [x] Genres and descriptions in Dutch (done)
- [x] More information per game: images, platforms, full description, PEGI rating and playing time on Discover and on a detail screen (done)
- [x] Accessibility: headings, labels, enough contrast and touch targets (done)
- [x] New red and navy theme (done)
- [x] Unit tests and a pre-commit hook (done)

Planned before the deadline (3 January 2027):

- [ ] Final version 1.0.0 and upload of the APK on Toledo (deadline 3 January 2027)

Later, after the course (2027). These are outside the scope of the final assignment:

- [ ] My Games collections: favourites, want to play, playing now, finished (later in 2027)
- [ ] Better recommendations that also use tags and the playing time (later in 2027)
- [ ] People: find gamers with a similar taste, with a compatibility score (later in 2027)
- [ ] Chats: contact other gamers. This needs People first (later in 2027)

<p align="right">(<a href="#readme-top">back to top</a>)</p>



<!-- RELEASE NOTES -->
## Release notes

### 1.0.0 (final assignment)

Version numbers follow semantic versioning.

* Android app (APK) with Discover, My Games, game details and Settings. 15 games with images.
* Login and registration with Supabase. The login is kept after a restart, also without internet.
* Likes are stored per user in the database.
* An age limit in Settings, a genre filter on Discover, and recommendations from your likes with the reason on the card.
* A profile tab with your statistics, and a question (games for myself, or for a child of a chosen age) that sets the age limit. Settings opens from the profile.
* Swipe or buttons to like or skip. Images, platforms and the full description per game.
* Native features: the app follows the dark mode and the language of the phone, and the profile picture can be taken with the camera or chosen from the gallery.
* English and Dutch, also the genres and the descriptions of the games. A red and navy theme in light and dark mode.
* 88 Cypress tests (67 end-to-end and 21 unit tests) and a pre-commit hook.

### 0.1.0 (first assignment)

* PWA with Discover and My Games, the database status badge, login and a live link on Vercel.

<p align="right">(<a href="#readme-top">back to top</a>)</p>



<!-- KNOWN LIMITS -->
## Known limits

* The app is tested on Android (one Xiaomi phone). iOS is not tested.
* Loading games and saving a like need an internet connection. Without it the app shows a message and a *Try again* button. Games that are already on the screen stay there when the connection drops, but after closing the app without internet there are no games and My Games is empty. Skipping works without internet; liking does not.
* A new game in the database only gets a stored image when it is added in `src/assets/gameImages.ts`. A link in the column `image_url` is used as a second choice.
* The recommendations only look at the genres of the games you liked. With few likes the order hardly changes.
* The age limit is kept on the phone, not in the account.
* The test plan has cases that can only be done by hand (marked *Phone*).

<p align="right">(<a href="#readme-top">back to top</a>)</p>



### Top contributors:

<a href="https://github.com/HasnainAsifUCLL/game-discovery-app/graphs/contributors">
  <img src="https://contrib.rocks/image?repo=HasnainAsifUCLL/game-discovery-app" alt="contrib.rocks image" />
</a>



<!-- CONTACT -->
## Contact

Hasnain Asif - hasnain.asif@student.ucll.be

Project Link: [https://github.com/HasnainAsifUCLL/game-discovery-app](https://github.com/HasnainAsifUCLL/game-discovery-app)

<p align="right">(<a href="#readme-top">back to top</a>)</p>



<!-- ACKNOWLEDGMENTS -->
## Acknowledgments

* [UCLL](https://www.ucll.be/)
* [Expo Documentation](https://docs.expo.dev/)
* [Supabase Documentation](https://supabase.com/docs)
* [Best-README-Template](https://github.com/othneildrew/Best-README-Template)

<p align="right">(<a href="#readme-top">back to top</a>)</p>



<!-- MARKDOWN LINKS & IMAGES -->
[contributors-shield]: https://img.shields.io/github/contributors/HasnainAsifUCLL/game-discovery-app.svg?style=for-the-badge
[contributors-url]: https://github.com/HasnainAsifUCLL/game-discovery-app/graphs/contributors
[forks-shield]: https://img.shields.io/github/forks/HasnainAsifUCLL/game-discovery-app.svg?style=for-the-badge
[forks-url]: https://github.com/HasnainAsifUCLL/game-discovery-app/network/members
[stars-shield]: https://img.shields.io/github/stars/HasnainAsifUCLL/game-discovery-app.svg?style=for-the-badge
[stars-url]: https://github.com/HasnainAsifUCLL/game-discovery-app
[Expo-badge]: https://img.shields.io/badge/Expo-000020?style=for-the-badge&logo=expo&logoColor=white
[Expo-url]: https://expo.dev/
[ReactNative-badge]: https://img.shields.io/badge/React_Native-20232A?style=for-the-badge&logo=react&logoColor=61DAFB
[ReactNative-url]: https://reactnative.dev/
[React-badge]: https://img.shields.io/badge/React-20232A?style=for-the-badge&logo=react&logoColor=61DAFB
[React-url]: https://react.dev/
[TypeScript-badge]: https://img.shields.io/badge/TypeScript-3178C6?style=for-the-badge&logo=typescript&logoColor=white
[TypeScript-url]: https://www.typescriptlang.org/
[ExpoRouter-badge]: https://img.shields.io/badge/Expo_Router-000020?style=for-the-badge&logo=expo&logoColor=white
[ExpoRouter-url]: https://docs.expo.dev/router/introduction/
[Supabase-badge]: https://img.shields.io/badge/Supabase-3ECF8E?style=for-the-badge&logo=supabase&logoColor=white
[Supabase-url]: https://supabase.com/
[Vercel-badge]: https://img.shields.io/badge/Vercel-000000?style=for-the-badge&logo=vercel&logoColor=white
[Vercel-url]: https://vercel.com/
