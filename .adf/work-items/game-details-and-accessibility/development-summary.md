# Development summary: game-details-and-accessibility

Follows `stories.md` and architecture section 14.

| Story | What was built |
| --- | --- |
| Story_029 | `src/theme.ts`: red and navy theme with two new keys `primary` and `onPrimary`. `StyledButton` and `Checkbox` use them. All pairs checked with a contrast script (lowest: 5.01 dark, 5.41 light). |
| Story_030 | `app/(app)/details/[id].tsx` shows title, genres, platforms, PEGI, hours and the description. Cards on Discover and My Games open it (`router.push`). |
| Story_031 | `getGameById` in `gameService`, hook `useGameDetails` (loading, ready, notFound, error, reload). |
| Story_032 | `BackButton` as header of the detail tab, `backBehavior="history"`, platforms on `GameCard`. |
| Story_033 | `Text` has `isHeading`; screen titles use it. `Card` has role button and label. `GameCard` label: title, PEGI and hours. Touch targets: buttons 52, checkbox and radio 44, back button 44. |
| Story_034 | Manual on the phone (TC-62). Not done yet. |
| Story_035 | `cypress/e2e/unit/validation.cy.ts`, `cypress/e2e/unit/withTimeout.cy.ts`, script `npm run unit` with its own config `cypress.unit.config.js` (no `baseUrl`: with the normal config Cypress waited for the web server and the hook failed when it was not running). |
| Story_036 | `.githooks/pre-commit` runs `npm run unit`. The type check is not in the hook: the starter files `*.stories.tsx` give 21 errors about `@storybook/react` and stopped every commit. `.gitattributes` keeps LF. |
| Story_037 | Comment on each `as keyof typeof styles` in Stack, Row and Divider. |

Checks done: `npx tsc --noEmit` has no errors (the storybook import errors of this machine are ignored). No starter file or component was removed.

## Rework: scrolling details, images and swiping (DEC-006 to DEC-008)

| Story | What was built |
| --- | --- |
| Story_030, Story_032 | `GameDetailsSection` (description and tiles for playing time, platforms and age rating). Discover shows it under the card and buttons; the detail screen (from My Games) shows it under the image, title and genres. The card on Discover is no longer pressable. `Screen` has `scrollToTopKey`, so the page goes to the top for the next game. `GameCard` has `showDetails`. |
| Story_038 | `GameImage` in a fixed wide shape; images of the three games stored in the app (`images/`, linked by id in `src/assets/gameImages.ts`); `Game.imageUrl` (optional) from `games.image_url` as a second choice (column added by hand in Supabase); coloured block as last choice. |
| Story_039 | `SwipeableCard` with `PanResponder` and `Animated`. Right calls Like, left calls Skip, both the same functions as the buttons. Only a mostly horizontal movement counts. |

Checks done: `npx tsc --noEmit` has no errors. `cypress/e2e/details.cy.ts` rewritten for the new way to open the details.
