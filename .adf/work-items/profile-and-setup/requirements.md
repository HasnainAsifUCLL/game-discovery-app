# Requirements: profile-and-setup

**Work item id:** `profile-and-setup`
**Source:** manual intake (no Jira connection). Two items of the roadmap ("Profile" and "Choice at setup") that the developer wanted in the final version, in the design of the developer's own mock-ups (profile tab, button on Discover, question with the age of a child). To be approved by the developer.

## Requirements

1. The tab bar has three tabs: Discover, My Games and Profile. Settings is no tab: it opens from the profile and has a back button.
2. The profile shows the initials of the user in a round picture, the name and the email.
3. The profile shows three statistics from the liked games: how many games were liked, the favourite genre (the genre that comes up most often) and the highest age rating (PEGI). Without liked games the first one is 0 and the others show a dash. The statistics follow the likes and the language of the app.
4. The profile shows the two games that were liked last, each opening its detail screen.
5. The profile has a row that says who the games are for ("Discovering for me" or "Discovering for my child (10 years)") and opens the question, and a row "Settings".
6. The first time a logged in user opens the app on a phone, a screen asks "Who are you finding games for?" with the answers "For myself" and "For my child", and a button "Start exploring". For a child the user chooses an age from 3 to 17 with a minus and a plus button.
7. The answer sets the age limit of Settings: all games (PEGI 18) for myself, and for a child the PEGI that suits the age (under 7: PEGI 3, from 7: PEGI 7, from 12: PEGI 12, from 16: PEGI 16).
8. At the top of Discover a button shows who the games are for ("For myself" or "For my child") and opens the question again. The question can also be opened from the profile. The user can change the age limit in Settings as before.
9. The question is asked once per phone. It is not asked again after a restart or a new login. "Reset settings" does not bring it back.
10. On the profile the user can change the round picture: take a photo with the camera or choose one from the gallery. The picture is square and replaces the initials. This is the second native feature of the app (camera and gallery).
11. The camera asks the permission of the user. When it is refused the user sees a message and nothing else changes.
12. The picture is kept on the phone for each user and can be removed, so the initials show again. It is not stored in the database.
13. The new rules are covered by unit tests and Cypress tests, and added to the test plan.

## Not included here

- Collections in My Games (they follow in their own work item).
- Statistics or pictures stored in the database or shared between users or phones.
- A question per user: the answer belongs to the phone, like the age limit, dark mode and language.
- People and Chats, a play style and match percentages.
