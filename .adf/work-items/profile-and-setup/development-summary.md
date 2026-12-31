# Development summary: profile-and-setup

Follows `stories.md` and architecture section 16.

| Story | What was built |
| --- | --- |
| Story_052 | `getProfileStats` (new, `src/utils/profileStats.ts`) counts the liked games, finds the genre that comes up most (a tie goes to the first in the alphabet) and the highest PEGI. Settings has a new card "Your statistics" that reads the liked games from `useGameStore` and uses `translateGenre` for the genre. |
| Story_053 | `SetupChoice` (new component) with the two answers. `useSettingsStore` has `setupDone` and `completeSetup(maxPegi)`, which sets the age limit and `setupDone` together. `app/(app)/_layout.tsx` shows `SetupChoice` instead of the tabs while `setupDone` is false. `CHILD_MAX_PEGI` (7) is in `gameFilter.ts`. |
| Story_054 | `setupDone` is kept with the other settings and `reset` leaves it alone, so the question is asked once per phone. The age limit can still be changed in Settings. |

Checks done: `npx tsc --noEmit -p tsconfig.typecheck.json` has no errors. The texts exist in English and Dutch.

Decisions:

- The storage of the settings reads synchronously on the web and on the phone, so the question does not flash for a user who answered before.
- A phone that already had the app (and no `setupDone`) sees the question once after the update.
- Cypress: `cypress/support/e2e.ts` writes `setupDone` in the settings of the browser before every test, so the existing tests go straight to the tabs. The tests of the question itself switch that off (`Cypress.env('showSetup', true)`).
