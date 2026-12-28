# Test results: more-games-and-preferences

Runs of 28 December 2026 on the web version (`npm run web` and `npx cypress run`). The database had the column `description_nl` filled for all 15 games.

| Test case | Where | Result |
| --- | --- | --- |
| TC-77 (`unit/recommendations.cy.ts`) | Machine | Passed (4 of 4) |
| TC-79 (`unit/gameText.cy.ts`) | Machine | Passed (2 of 2) |
| TC-70 to TC-74, TC-78 and TC-80 (`preferences.cy.ts`) | Web | Passed (7 of 7) |
| `discover.cy.ts` after the new ranking | Web | Passed (14 of 14) |
| `settings.cy.ts` and `navigation.cy.ts` | Web | Passed (11 of 11 and 1 of 1) |
| TC-69 (`unit/gameFilter.cy.ts`) | Machine | Passed (4 of 4) |
| **All specs together** (`npx cypress run`, branch `feature/v1`) | Web and machine | **Passed: 72 of 72** (56 end-to-end and 16 unit tests), before undo for skip was added |
| **All specs together after undo for skip** (`npx cypress run`) | Web and machine | **Passed: 73 of 73** (57 end-to-end and 16 unit tests). The first full run had 72 of 73: TC-73 failed because its helper `likeAllGames` clicked "Like" again before the last like was saved. After the helper waits for the new message, `preferences.cy.ts` passed 7 of 7 and the other specs 66 of 66 |
| TC-81 and the other Discover tests (`discover.cy.ts`, after undo for skip) | Web | Passed (15 of 15) |
| `preferences.cy.ts` (TC-70 to TC-74, TC-78, TC-80) and `discover.cy.ts` after the genre button | Web | Passed (7 of 7 and 15 of 15) |
| TC-67, TC-75, TC-76 and TC-82 on the phone | Phone | Not done yet (after the new APK) |

Faults found, all in the tests or small web details, not in the rules of the app:

- The `before each` waited for the skip button to be visible, but the genre row and the taller card pushed it out of the window. Fixed: window 1000 x 800 and a lower image on Discover.
- TC-70: React Native Web does not turn `accessibilityState` into an HTML attribute. Fixed: `aria-selected` on the genre buttons and `aria-checked` on the radio buttons (this also helps the web version).
- TC-71 looked for "PEGI 12", which is also in Settings ("Up to PEGI 12"), because the other tabs stay in the page. Fixed: it checks the titles of the games.
- TC-72 skipped the only game of a genre and expected "No games left in this genre". Skipping gives "No more games" with "Start over", as designed; the message comes after liking it. After the ranking was added, the game that follows a like also changed, so the test checks the message and the button, not a title.
- TC-26 (`navigation.cy.ts`): "Appearance" in Settings is now below the card "Preferences" and out of view. Fixed: the test scrolls to it first.
- TC-15 and TC-50 (`discover.cy.ts`): the taller card pushed the text out of view. Fixed: the tests scroll to it first.

Other checks: `npx tsc --noEmit -p tsconfig.typecheck.json` passed.
