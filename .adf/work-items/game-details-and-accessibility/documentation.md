# Documentation: game-details-and-accessibility

## What the user gets

- On Discover, scroll down under the card to read "About this game": the full description and tiles for playing time, platforms and age rating. In My Games, press a card to open a detail screen with the same information; "Back" returns to My Games.
- An image of every game on the cards and the detail screen (since the work item `more-games-and-preferences` whole and in its own shape). The images are stored in the app, so they also show without internet. A game without an image shows a coloured block with the first letter.
- Swipe the card on Discover to the right to like and to the left to skip. The buttons stay.
- A new red and navy look in light and dark mode.
- Screen titles, cards and buttons that a screen reader (TalkBack) announces clearly.

## What the developer gets

- Supabase: add the column `games.image_url` once in the SQL editor (and fill in the three links). Do this before using the new app.
- `npm run typecheck` and `npm run unit` (Cypress unit tests of `validation.ts` and `withTimeout.ts`, with their own config `cypress.unit.config.js` without `baseUrl`, so `npm run web` does not have to run).
- A pre-commit hook: run `git config core.hooksPath .githooks` once. Before every commit the unit tests run, and a failing test stops the commit. The type check is not in the hook (the starter files `*.stories.tsx` give errors about `@storybook/react`); run it by hand with `npm run typecheck`.

## How to test

See `TESTPLAN.md`, section 7 (TC-56 to TC-60) and section 8 (TC-61 to TC-68).

## Known limits

- The detail screen is read only.
- A new game only gets a stored image when it is added to `src/assets/gameImages.ts`. As a second choice the link in `games.image_url` is used.
- A swipe is tested by hand (TC-66), not with Cypress.
- The E2E tests are not part of the hook (they need `npm run web`).
- Tested on one Android phone (Xiaomi). iOS is not tested.
