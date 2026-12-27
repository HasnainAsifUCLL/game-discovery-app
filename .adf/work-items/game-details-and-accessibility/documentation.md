# Documentation: game-details-and-accessibility

## What the user gets

- Press a game card on Discover or in My Games to open a detail screen with title, genres, platforms, PEGI rating, playing time and the full description. "Back" returns to the previous screen.
- A new red and navy look in light and dark mode.
- Screen titles, cards and buttons that a screen reader (TalkBack) announces clearly.

## What the developer gets

- `npm run typecheck` and `npm run unit` (Cypress unit tests of `validation.ts` and `withTimeout.ts`).
- A pre-commit hook: run `git config core.hooksPath .githooks` once. Before every commit the type check and the unit tests run, and a failing check stops the commit.

## How to test

See `TESTPLAN.md`, section 8 (TC-65 to TC-69) and section 9 (TC-70 to TC-74).

## Known limits

- The detail screen is read only.
- The E2E tests are not part of the hook (they need `npm run web`).
- Tested on one Android phone (Xiaomi). iOS is not tested.
