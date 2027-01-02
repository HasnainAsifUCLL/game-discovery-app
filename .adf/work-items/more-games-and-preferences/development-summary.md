# Development summary: more-games-and-preferences

Follows `stories.md` and architecture section 15.

| Story | What was built |
| --- | --- |
| Story_039 | Twelve games added in Supabase by hand. `gameImages.ts` links the images to the title (lower case, without spaces and signs) and gives the module number. `GameImage` takes the shape from the image (`expo-asset`), between ratio 0.9 and 2.1, and at most 260 high (200 on Discover so the buttons stay in view). `GameHero` (new) shows the image with genres and title under it. `Card` has a `flush` option (no padding). `GameCard` and the detail screen use `GameHero`. |
| Story_040 | `useSettingsStore` has `maxPegi` and `setMaxPegi`, kept with the other settings. `reset` leaves it alone. |
| Story_041 | Settings has a card "Preferences" with `Radio` buttons for the age limit. `Radio` now also sets `aria-checked`. |
| Story_042 | `filterGames` (new, `src/utils/gameFilter.ts`) hides liked games, games above the limit and games of another genre. Discover uses it and starts from the first game when the limit changes. |
| Story_043 | `getGenresWithin` gives the genre buttons. Discover shows them in `ChoiceChips` (new component), behind one button "Genre" that opens and closes the list (Story_050). |
| Story_044 | `filterGames` also counts the games hidden by the age limit. Discover shows "No games left in this genre" with "Show all genres", or the hidden-by-limit message. |
| Story_045 | `rankGames` (new, `src/utils/recommendations.ts`): the score of a game is the sum, over its genres, of the number of liked games with that genre; a stable sort puts the highest score first. Discover ranks again after every like and remembers skipped games by id (`skippedIds`), so a skipped game does not come back until "Start over". The swipe hint is one short line. |
| Story_046 | `rankGames` also gives the newest liked game that shares a genre. `GameHero` and `GameCard` have a `reason` text ("Because you liked {title}") above the genres. |
| Story_047 | `translateGenre` (new, `src/utils/gameText.ts`) has a fixed list of Dutch genre names and keeps an unknown genre as it is. The genre buttons and the badges use it. |
| Story_049 | Discover keeps the last action (`lastAction`: like or skip). `UndoToast` (new component) floats over the top of the screen with the message and "Undo"; it goes away after 6 seconds. "Undo" of a skip takes the id out of `skippedIds`; "Undo" of a like calls `unlikeGame`. |
| Story_050 | Discover has `genresOpen`. The button "Genre: <choice>" (`genre-toggle`) opens `ChoiceChips`; `chooseGenre` and a new age limit close it again. |
| Story_048 | New optional column `games.description_nl`, added by hand in Supabase (`Game.descriptionNl`). `getDescription` gives the Dutch text in Dutch and the English text otherwise. The card and the detail screen use it. |

Checks done: `npx tsc --noEmit -p tsconfig.typecheck.json` has no errors. The texts exist in English and Dutch.

Decisions and changes found by testing:

- Favourite genres in Settings (first build of this work item) were removed after the first try: choosing genres in Settings and again on Discover was confusing. The app now learns from the likes.
- A blurred copy of the image behind it (first idea) only showed on one side in the browser. It was removed: the sides use the plain background colour.
- A dark band with the title over the image hid half of many images. Removed: genres and title are under the image.
- The chips were first two full rows, then one row that scrolls sideways. The phone test showed that you had to swipe to find a genre, so they first went on rows under each other, which pushed the card down. They are now behind one button that opens the list.
- The message with "Undo" was first between the genre buttons and the card, and pushed the buttons down so they were half out of view. It now floats over the top of the screen.
- Cypress window made 1000 x 800 (was 660), because the buttons did not fit in view.
