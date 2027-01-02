# Analysis: game-details-and-accessibility

> Sources: `requirements.md` of this work item, the lecturer's slides (development guidelines, settings, testing), the feedback on assignment 1 and the first phone test. Every decision below was approved by the developer in the analysis session.

## 1. Purpose and scope

Make the app complete and consistent: a detail screen per game, a recognisable look, a screen that can be used with a screen reader, and tests of the pure logic. In scope: requirements 1 to 10. Out of scope: see `requirements.md`.

## 2. Capabilities

| ID | Capability |
| --- | --- |
| CAP-001 | Open the detail screen from a card on Discover and My Games. |
| CAP-002 | Load one game by id through the service layer, with loading, error and not found states. |
| CAP-003 | Go back from the detail screen. |
| CAP-004 | Show the platforms on the card. |
| CAP-005 | Headings, labels and touch targets for a screen reader. |
| CAP-006 | New colour theme with checked contrast. |
| CAP-007 | Unit tests of `validation.ts` and `withTimeout.ts`. |
| CAP-008 | Pre-commit hook with type check and unit tests. |
| CAP-009 | Comments on the `as` assumptions of the starter components. |

## 3. Business rules

- BR-DET-001: the detail screen is read only. Like and Remove stay on Discover and My Games.
- BR-DET-002: a game that does not exist shows a message, not an error.
- BR-DET-003: every text and background pair of the theme has a contrast of at least 4.5:1 (WCAG AA).
- BR-DET-004: the theme uses only the colours of the `Colors` interface, so no screen has its own colours.

## 4. Decisions

| ID | Decision |
| --- | --- |
| DEC-001 | Scope: detail screen, accessibility, unit tests, restyle (no filter, no collections, no sharing). |
| DEC-002 | Colour style: red and navy. The developer left the final choice open. Own colour values, no images, characters or logos; a red-and-navy mix so it does not look like the black and red look of one known app. |
| DEC-003 | The detail screen is read only (BR-DET-001). |
| DEC-004 | A pre-commit hook runs `npm run unit` (changed after the first commit: the type check was taken out, because the starter files `*.stories.tsx` give 21 errors about `@storybook/react` that block every commit; `npm run typecheck` stays available by hand). The E2E tests are not in the hook, because they need the web server. The hook lives in `.githooks/` and is switched on with `git config core.hooksPath .githooks` (no extra package needed). |
| DEC-005 | Unit tests are plain Cypress spec files in `cypress/e2e/unit/` that import the pure functions. No component test setup. |
| DEC-006 | Changed after the first design (Figma example of the developer): on Discover the details are shown by scrolling down, not by pressing the card. In My Games a press on the card still opens the detail screen. Both use one shared component `GameDetailsSection`. This replaces DEC-003 only for the way to open the details; the details stay read only. |
| DEC-007 | Swipe with `PanResponder` and `Animated` from React Native (no extra package). Right is Like, left is Skip. The buttons stay (screen reader). The swipe is tested by hand on the phone (TC-64). |
| DEC-008 | Images (changed after the first test, the links of search results were cut off and blurry): the images are stored in the app, in the project folder `images`, three images of the same shape (460 by 215). They are linked to the game by its id in `src/assets/gameImages.ts`. The table `games` keeps an optional column `image_url` (text) with a link as a second choice. No image at all, or a link that fails, shows a coloured block. The image has a fixed wide shape, so nothing is cut off. Not included: screenshots, video, match percentage, "liked by" and store links (no data for them). |

## 5. Open questions

None. See `analysis-open-questions.md`.
