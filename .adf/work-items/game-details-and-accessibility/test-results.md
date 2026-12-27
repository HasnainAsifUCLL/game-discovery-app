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

## After the rework (scrolling details, images, swiping)

Run of 27 December 2026, web version. All 56 Cypress tests passed: `details` 5, `discover` 14, `login` 18, `settings` 12, `navigation` 1, `unit` 6 (3 + 3).

| Test case | Where | Result |
| --- | --- | --- |
| TC-65 to TC-69 (`details.cy.ts`, rewritten) | Web | Passed |
| `discover`, `login`, `settings`, `navigation` specs | Web | Passed |
| TC-74 pre-commit hook | Machine | First the hook stopped a commit because of the type check (21 errors in the starter `*.stories.tsx` files): taken out. Then it stopped a commit because Cypress waited for the web server: the unit tests got their own config without `baseUrl`. To test again: with `npm run web` closed the commit must pass. |
| TC-75 swipe | Phone (Xiaomi, build of 27 Dec 2026, evening) | Passed: a short drag goes back, a swipe right likes, a swipe left skips, scrolling still works |
| TC-76 images | Phone | Passed: same wide shape, not cut off |
| TC-77 images without internet | Phone | Passed: images show in flight mode after a restart |
| TC-70 new theme in light and dark | Phone | Passed: readable, red buttons and active tab |
| Details under the card on Discover (TC-65) and detail screen with Back from My Games (TC-66, TC-67) | Phone | Passed |
| TC-71 TalkBack | Phone | Not done yet |

Faults found while testing, all in the tests or in the first version of the new screens, and fixed:

- The test took the hidden "About this game" of Discover behind the detail screen: it now looks only inside the detail screen (`details-content`).
- The page of Discover became longer, so Cypress scrolled and the error message of TC-57 was out of view: the test scrolls to it first.
- The image was too high on a wide screen and pushed the buttons out of view: the image is at most 180 high.
- The first images (links of search results) were cut off in different ways: the images are now stored in the app in the same wide shape.
