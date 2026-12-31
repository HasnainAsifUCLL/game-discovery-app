# Documentation: profile-and-setup

## What the user gets

- A tab Profile with the initials, name and email, three statistics (games liked, favourite genre, highest PEGI), the two games liked last, a row that says who the games are for, and a row "Settings". Settings is no tab any more.
- The first time on a phone, a question: "Who are you finding games for?" with "For myself" (all games, PEGI 18) or "For my child" with an age from 3 to 17 (PEGI 3, 7, 12 or 16), and the button "Start exploring".
- On the profile, a button "Change photo": take a photo with the camera or choose one from the gallery, and remove it again. The round picture shows the photo instead of the initials.
- A button at the top of Discover (and the row on the profile) that shows the choice and opens the question again.

## What the developer gets

- The statistics and the age rule are calculated on the phone. No new table and no SQL.
- `setupDone`, `audience` and `childAge` are part of the settings of the phone (`useSettingsStore`).
- In Cypress the question is switched off for all tests except `setup.cy.ts`, and `cy.openSettings()` opens Settings through the profile.

## How to test

See `TESTPLAN.md`, section 10 (TC-83 to TC-95).

## Known limits

- The picture belongs to the phone and the user, not to the database: on another phone the initials show.
- On the web the camera is not available in the test browser, so the camera and the gallery are tested by hand on the phone (TC-95).

- The answer belongs to the phone, not to the account: a second user on the same phone is not asked again and gets the same age limit.
- The statistics only use the genres and age ratings of the liked games, and they are not stored.
- The age limit in Settings can be set by hand to another value than the age of the child gives. The profile then still shows the last answer.
