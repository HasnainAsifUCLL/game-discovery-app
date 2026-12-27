# Test results: game-details-and-accessibility

Run of 27 December 2026 on the web version (`npm run web` and `npx cypress run`).

| Test case | Where | Result |
| --- | --- | --- |
| TC-65 to TC-69 (`cypress/e2e/details.cy.ts`) | Web | Passed (5 of 5) |
| TC-72 (`unit/validation.cy.ts`) | Machine | Passed (3 of 3) |
| TC-73 (`unit/withTimeout.cy.ts`) | Machine | Passed (3 of 3) |
| Existing specs after the theme and card changes: `login` 18, `discover` 14 (including TC-62 and TC-63), `navigation` 1, `settings` 12 | Web | Passed |
| TC-74 pre-commit hook | Machine | Not done yet |
| TC-70 new theme, light and dark | Phone | Not done yet |
| TC-71 TalkBack on every screen | Phone | Not done yet |

Faults found in the first run, all in the tests and not in the app:

- TC-19, TC-20 and TC-25 (`settings.cy.ts`) compared the text colour with the old theme. Fixed: `cypress/support/constants.ts` has the new ink colours.
- TC-66 clicked the card of Discover, which stays in the page behind My Games and cannot be clicked. Fixed: the test takes the last card, the one of My Games.

Other checks: `npx tsc --noEmit` passed. Contrast script passed (lowest 5.01 dark, 5.41 light).
