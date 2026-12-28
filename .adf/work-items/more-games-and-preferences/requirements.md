# Requirements: more-games-and-preferences

**Work item id:** `more-games-and-preferences`
**Source:** manual intake (no Jira connection). Written after the developer found the app too thin: only three games, no way to choose what to see, and English texts in a Dutch app. Phase 0 to phase 2 of the plan for the final version (collections in My Games follow as their own work item). To be approved by the developer.

## Requirements

1. The catalogue has 15 games with different genres and age ratings (PEGI 3 to 18). The twelve new games are added by hand in Supabase.
2. Every game with an image stored in the app shows it whole, in its own shape (between tall and wide), running to the edges of the card, with the genres and the title under it. Nothing is cut off. This holds on Discover, in My Games and on the detail screen.
3. In Settings the user can choose an age limit (PEGI 3, 7, 12, 16 or 18, default 18). It is kept on the phone after closing the app.
4. Discover does not show games above the age limit.
5. Discover has a row of genre buttons ("All" and the genres of the games within the age limit). One button "Genre" opens the list of genres ("All" and the genres of the games within the age limit) and closes it again after a choice, so the card does not move. Choosing a genre shows only the games of that genre.
6. When nothing is left to show, the user sees why: the genre has no games left (with a button to show all genres) or the rest is hidden by the age limit (with a hint to change it in Settings).
7. Discover learns from the likes: after every like, the games that share a genre with the liked games come first. The user does not have to choose genres in advance.
8. A recommended game says why: "Because you liked <title>", with the newest liked game that shares a genre.
9. The genre names and the descriptions follow the language of the app. A game without a Dutch description shows the English one.
10. The new rules are covered by unit tests and Cypress tests, and added to the test plan.
11. After a like and after a skip, Discover shows a message with an "Undo" button. The message floats over the top of the screen, so the buttons do not move, and it goes away after a few seconds.

## Not included here

- Choosing favourite genres by hand. This was built first and removed: it was confusing to choose genres in Settings and again on Discover, and learning from the likes is how other apps work.
- A match percentage per game.
- Collections in My Games.
- Saving the age limit in the database or per user (it belongs to the phone, like dark mode and language).
- A choice of age limit at the first start.
