# Development summary: profile-and-setup

Follows `stories.md` and architecture section 16.

| Story | What was built |
| --- | --- |
| Story_051 | `getProfileStats` (`src/utils/profileStats.ts`) counts the liked games, finds the genre that comes up most (a tie goes to the first in the alphabet) and the highest PEGI. The profile shows them in three columns (`stat-liked`, `stat-genre`, `stat-pegi`). |
| Story_054 | New tab `app/(app)/profile.tsx` (initials from `getInitials`, name, email, statistics, the two last liked games, the rows "Discovering for ..." and "Settings"). `RowLink` (new component) is the row. In `app/(app)/_layout.tsx` Settings and the question are hidden tab routes (`href: null`) with a `BackButton`, so they are no tabs. Icon `user` added. The statistics card was removed from Settings. |
| Story_052 | `SetupChoice` (new component): two `Radio` cards, the age stepper for a child and the button "Start exploring". `useSettingsStore` has `setupDone`, `audience`, `childAge` and `completeSetup(audience, childAge)`. `AppLayout` shows `SetupChoice` instead of the tabs while `setupDone` is false. |
| Story_056 | `pegiForAge` (`gameFilter.ts`): under 7 gives PEGI 3, from 7 PEGI 7, from 12 PEGI 12, from 16 PEGI 16. The stepper runs from `MIN_CHILD_AGE` (3) to `MAX_CHILD_AGE` (17) and starts at `DEFAULT_CHILD_AGE` (10). |
| Story_053 | The three values are kept with the other settings and `reset` leaves them alone. |
| Story_055 | `AudienceChip` (new component) at the top of Discover and the row on the profile open the route `app/(app)/setup.tsx`, which shows `SetupChoice` with the saved choice and goes back when the user presses "Start exploring". |
| Story_057 | New package `expo-image-picker` (plugin in `app.json` with the texts for the camera and the photos; no microphone). `photoService.ts` (`pickPhoto`) asks the permission for the camera and opens the camera or the gallery as a square picture; it gives "ok", "cancelled" or "denied". The profile has the button "Change photo" with "Take a photo" and "Choose from gallery" and a message when the permission is refused. `ProfileAvatar` (new component) shows the photo, or the initials when there is no photo or it cannot be shown. |
| Story_058 | `usePhotoStore` (new) keeps the uri of the picture by user id, in the same storage as the settings, under its own key. "Remove photo" is only shown when there is a picture. |

Checks done: `npx tsc --noEmit -p tsconfig.typecheck.json` has no errors. The texts exist in English and Dutch.

Decisions:

- The storage of the settings reads synchronously on the web and on the phone, so the question does not flash for a user who answered before.
- A phone that already had the app (and no `setupDone`) sees the question once after the update.
- The age limit in Settings can still be changed by hand. It does not change "For my child" or the age; the profile shows the last answer to the question.
- The picture is kept as the uri that the picker gives, on the phone, by user id. A picture that cannot be shown (for example when the system cleared its cache) falls back to the initials. There is no database column and no upload, so there is no SQL.
- The age is a minus and a plus button, not a slider: no extra package, easy to test and easy to use with a screen reader.
- Cypress: `cypress/support/e2e.ts` writes `setupDone` in the settings of the browser before every test, so the existing tests go straight to the tabs. The tests of the question itself switch that off (`Cypress.env('showSetup', true)`). `cy.openSettings()` (new command) goes to Settings through the profile.
