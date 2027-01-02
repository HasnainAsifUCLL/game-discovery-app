# Requirements: game-details-and-accessibility

**Work item id:** `game-details-and-accessibility`
**Source:** manual intake (no Jira connection). Written from the assignment (consistent UX and UI, usable app), the feedback on the first assignment ("not usable for screen readers"), the lessons (accessibility, testing, dev guidelines) and the first test of the app on a phone. To be approved by the developer.

## Requirements

1. The user sees the details of a game by scrolling down on Discover (full description, playing time, platforms and PEGI rating under the card) and by pressing a card in My Games, which opens a detail screen with the same information.
2. The detail screen loads the game by its id through a service. While loading the user sees a spinner. When loading fails the user sees a message and "Try again". When the game does not exist the user sees a message.
3. The user can go back from the detail screen to the screen they came from.
4. The game cards show the platforms next to the genres, PEGI rating and playing time, and look consistent on Discover, My Games and the detail screen, in light and dark mode.
5. Screen titles are announced as headings by a screen reader. Cards, badges and buttons have labels that read out the useful facts (title, PEGI rating, playing time). Touch targets are at least 44 points high.
6. Every screen of the app (login, register, Discover, My Games, detail, Settings) has headings, labels and large enough touch targets for a screen reader.
7. The pure logic of the app (the checks in `src/utils/validation.ts` and the time limit in `src/services/withTimeout.ts`) has unit tests that run with Cypress.
8. The few `as` assumptions in the starter components get a short comment that explains them (development guideline: no `as` without a comment).
9. The app gets a new colour theme (red and navy) in light and dark mode. Every text and background pair has a contrast of at least 4.5:1. The colours are changed in one place (`src/theme.ts`).
10. A pre-commit hook runs the unit tests before every commit (lesson: run tests before commit).
11. Each game has an image (a link stored in the database). It is shown on the card and on the detail screen. When there is no image, or it cannot be loaded, a coloured block with the first letter of the title is shown.
12. On Discover the user can swipe the card to the right to like and to the left to skip, as well as use the buttons. The buttons stay, so the app also works with a screen reader.

## Not included here

- A genre filter, collections inside My Games and sharing a game (later, after the course).
- The language attribute of the web page (`lang` in the HTML): the final app is the Android app, so this only matters for the PWA.
- iOS.
- Running the full Cypress E2E tests in the hook (they need the web server).
- Gradients and images in the theme (only flat colours).
