# Requirements: profile-and-setup

**Work item id:** `profile-and-setup`
**Source:** manual intake (no Jira connection). Two items of the roadmap ("Profile" and "Choice at setup") that the developer wanted in the final version. To be approved by the developer.

## Requirements

1. In Settings the user sees a card "Your statistics" with the number of liked games, the favourite genre (the genre that comes up most often in the liked games) and the highest age rating of the liked games. Without liked games the card says that the user can like games to see the statistics.
2. The statistics follow the likes: after liking or removing a game they change.
3. The genre in the statistics follows the language of the app.
4. The first time a logged in user opens the app on a phone, a screen asks "Who are you finding games for?" with two answers: "For myself" (age limit PEGI 18) and "For my child" (age limit PEGI 7).
5. The answer sets the age limit of Settings. The user can change the age limit later in Settings.
6. The question is asked once per phone. It is not asked again after a restart or a new login. "Reset settings" does not bring it back.
7. The new rules are covered by unit tests and Cypress tests, and added to the test plan.

## Not included here

- Collections in My Games (they stay on the roadmap).
- Statistics stored in the database or shared between users.
- A question per user: the answer belongs to the phone, like the age limit, dark mode and language.
- People and Chats.
