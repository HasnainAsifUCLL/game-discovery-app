# Documentation: more-games-and-preferences

## What the user gets

- 15 games to discover, from PEGI 3 to PEGI 18, each with an image that is shown whole.
- In Settings, a card "Preferences" with the age limit (PEGI 3, 7, 12, 16 or 18). It is kept on the phone.
- On Discover, one button "Genre" that opens the list of genres (it closes after a choice), and no games above the age limit.
- Recommendations: after every like the games that fit the liked games come first, and the card says "Because you liked ...".
- The genre names and the descriptions in Dutch when the app is in Dutch.
- "Undo" after a like and after a skip. The message floats over the top and goes away by itself.
- A clear message when nothing is left: no games left in the genre ("Show all genres"), or games hidden by the age limit.

## What the developer gets

- New games are added by hand in Supabase, with the Dutch description in the column `description_nl`. The column and the texts exist only in the developer's database; there is no SQL file in the project. A game without `description_nl` shows the English description.
- A new game gets its stored image by adding the file to `images/` (name: title in lower case, without spaces and signs) and one line in `src/assets/gameImages.ts`.
- A genre that is new in the database shows on Discover with its own name. To give it a Dutch name, add it to the list in `src/utils/gameText.ts`.
- Cypress now uses a window of 1000 x 800.

## How to test

See `TESTPLAN.md`, section 9 (TC-67 to TC-80).

## Known limits

- The recommendations only use the genres of the liked games. With few likes the order hardly changes.
- The age limit belongs to the phone, not to the account: another user on the same phone sees the same limit. Like the dark mode and the language.
- The swipe, the genre button and the images on the phone are checked by hand (TC-73, TC-74, TC-80).
- The app needs internet for the games and the likes. Games that are already loaded stay on the screen when the connection drops, but after closing the app without internet there are no games and My Games is empty. Skipping works without internet; liking does not.
