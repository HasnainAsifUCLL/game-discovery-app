# Requirements: discover-and-my-games

**Work item id:** `discover-and-my-games`
**Source:** manual intake (no Jira connection). Written from the assignment (a working app that helps to discover games) and from the behaviour of the Discover and My Games screens as they exist now. To be approved by the developer.

## Requirements

1. The Discover screen shows the games from the catalogue (Supabase table `games`) one at a time, with title, genres, description, PEGI rating and playing time.
2. The user can skip a game (the next game is shown) or like it (the game is added to My Games and the next game is shown).
3. After a like the user sees a message with the game title and can undo the like.
4. Games the user already liked are not shown again on Discover. When no game is left, the user sees an explanation, and "Start over" when games were skipped.
5. When the catalogue cannot be loaded, the user sees a message and can try again. A badge shows whether the database is online.
6. My Games shows the liked games and lets the user remove a game. With no liked games it shows an explanation.
7. The liked games are kept per user: they are still there after a restart and after logging in again, and one user never sees the games of another user. (This replaces the current behaviour where liked games only live in memory.)
8. All texts of both screens are available in English and Dutch, and both screens work in light and dark mode.
9. Both screens are usable with a screen reader: buttons have a label, messages are announced.

## Not included here

- A detail screen per game, nicer cards, collections inside My Games, a genre filter and sharing (planned as extras after this work item).
- Changing the catalogue (it is filled by the developer in Supabase).
- Anything about the Settings screen or the account (see the other work items).
