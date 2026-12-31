# Documentation: profile-and-setup

## What the user gets

- In Settings, a card "Your statistics": games liked, favourite genre and the highest age rating of the liked games.
- The first time on a phone, a question: "Who are you finding games for?". "For myself" keeps all games (PEGI 18), "For my child" sets the limit to PEGI 7. The limit can be changed in Settings.

## What the developer gets

- The statistics are calculated on the phone from the liked games. No new table and no SQL.
- `setupDone` is part of the settings of the phone (`useSettingsStore`).
- In Cypress the question is switched off for all tests except `setup.cy.ts`.

## How to test

See `TESTPLAN.md`, section 10 (TC-83 to TC-88).

## Known limits

- The answer belongs to the phone, not to the account: a second user on the same phone is not asked again and gets the same age limit.
- The statistics only use the genres and age ratings of the liked games, and they are not stored.
