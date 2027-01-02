# Stories: more-games-and-preferences

> Sources: `requirements.md`, `.adf/architecture/architecture.md` (section 15).
> Story numbers continue after `game-details-and-accessibility` (up to Story_038).

## Epic 1: More games

### Story_039: Twelve more games and a card that fits every image

- **Epic:** More games
- **Description:** As a user, I want more games to choose from, and a clear picture of each one.
- **Acceptance criteria:**
  1. Given the catalogue, then it holds 15 games from PEGI 3 to PEGI 18.
  2. Given a game with an image, when I see its card, then the whole image is shown in its own shape up to the edges of the card, with the genres and the title under it.
  3. Given a very tall image, then the sides stay in the plain background colour and nothing is cut off.
- **Test scenarios:** TC-65 and TC-74 (by hand), existing Cypress specs on the cards.
- **Requirement:** requirements 1 and 2.

## Epic 2: Preferences

### Story_040: Keep the age limit

- **Epic:** Preferences
- **Description:** As a user, I want the app to remember my age limit.
- **Acceptance criteria:**
  1. Given the settings store, then it holds `maxPegi` (18 at first).
  2. Given I choose a limit, when I close and open the app, then my choice is still there.
  3. Given I press "Reset settings", then the age limit stays.
- **Test scenarios:** TC-68.
- **Requirement:** requirement 3.

### Story_041: Age limit in Settings

- **Epic:** Preferences
- **Description:** As a user, I want to set my age limit in Settings.
- **Acceptance criteria:**
  1. Given Settings, then I see a card "Preferences" with the five age limits as radio buttons and a short explanation.
  2. Given the card, then a screen reader announces which limit is chosen.
- **Test scenarios:** TC-68, TC-73.
- **Requirement:** requirement 3.

## Epic 3: Choose what you see

### Story_042: Age limit on Discover

- **Epic:** Choose what you see
- **Description:** As a user, I want Discover to hide games above my age limit.
- **Acceptance criteria:**
  1. Given the limit is PEGI 3, when I use Discover, then I only see games with PEGI 3.
  2. Given I change the limit, then Discover starts again from the first game.
- **Test scenarios:** TC-67, TC-69.
- **Requirement:** requirement 4.

### Story_043: Genre filter on Discover

- **Epic:** Choose what you see
- **Description:** As a user, I want to filter Discover by genre.
- **Acceptance criteria:**
  1. Given Discover, then I see one button "Genre: <my choice>". When I press it, the genre buttons open: "All" and the genres of the games within my age limit (Story_050).
  2. Given I choose a genre, then I only see games of that genre, from the first one, and the list closes. Choosing "All" shows all genres.
- **Test scenarios:** TC-67, TC-70, TC-72, TC-73.
- **Requirement:** requirement 5.

### Story_044: Say why nothing is left

- **Epic:** Choose what you see
- **Description:** As a user, I want to know why Discover is empty.
- **Acceptance criteria:**
  1. Given I liked every game of the chosen genre, then I see "No games left in this genre" and a button "Show all genres".
  2. Given every game that is left is above my age limit, then I see that games above PEGI X are hidden and that I can change the limit in Settings.
  3. Given I skipped the rest, then the existing message "No more games" and "Start over" stay.
- **Test scenarios:** TC-70, TC-71.
- **Requirement:** requirement 6.

## Epic 4: Recommendations and Dutch texts

### Story_045: Recommend from the likes

- **Epic:** Recommendations and Dutch texts
- **Description:** As a user, I want Discover to show games that fit what I liked, without choosing genres first.
- **Acceptance criteria:**
  1. Given I have no likes, then the games come in the order of the catalogue.
  2. Given I like a game, then the games that share a genre with my liked games come first. A genre that several liked games share counts more.
  3. Given I skip a game, then it does not come back until I start over.
  4. The hint under the card is one short line: "Swipe right to like, left to skip."
- **Test scenarios:** TC-75 (unit), TC-76.
- **Requirement:** requirement 7.

### Story_046: Say why a game is recommended

- **Epic:** Recommendations and Dutch texts
- **Description:** As a user, I want to know why a game is shown.
- **Acceptance criteria:**
  1. Given a game shares a genre with a game I liked, then the card says "Because you liked <title>" above the genres, with the newest liked game that shares a genre.
  2. Given I have no likes, then no reason is shown.
- **Test scenarios:** TC-75 (unit), TC-76.
- **Requirement:** requirement 8.

### Story_047: Genre names in the language of the app

- **Epic:** Recommendations and Dutch texts
- **Description:** As a Dutch user, I want the genres in Dutch.
- **Acceptance criteria:**
  1. Given the language is Dutch, then the genre buttons and the genre badges on the cards show Dutch names (for example "Actie" and "Open wereld").
  2. Given a genre without a Dutch name, then its own name is shown.
- **Test scenarios:** TC-77 (unit), TC-78.
- **Requirement:** requirement 9.

### Story_048: Descriptions in the language of the app

- **Epic:** Recommendations and Dutch texts
- **Description:** As a Dutch user, I want the description of a game in Dutch.
- **Acceptance criteria:**
  1. Given the language is Dutch and the game has a Dutch description, then the card and the detail screen show it.
  2. Given the language is English, or the game has no Dutch description, then the English description is shown.
- **Test scenarios:** TC-77 (unit).
- **Requirement:** requirement 9.

## Epic 5: Easier to use
### Story_049: Undo a skip, with a message that does not move the screen

- **Epic:** Easier to use
- **Description:** As a user, I want to take back a skip as well as a like, without the buttons moving.
- **Acceptance criteria:**
  1. Given I skipped a game, then I see "Skipped: <title>" and the button "Undo". "Undo" shows that game again.
  2. Given I liked a game, then I see the message and "Undo" in the same place, and "Undo" removes the like (Story_019).
  3. Given the message is shown, then it floats over the top of the screen. The genre buttons, the card and the buttons "Skip" and "Like" do not move.
  4. Given I do nothing, then the message goes away after a few seconds.
- **Test scenarios:** TC-29, TC-79, TC-80.
- **Requirement:** requirement 11.

### Story_050: One genre button that opens the list

- **Epic:** Easier to use
- **Description:** As a user, I want the card to stay where it is, and still see all genres when I look for one.
- **Acceptance criteria:**
  1. Given Discover, then the genres take one row: the button "Genre: <my choice>".
  2. Given I press the button, then the genre buttons open under it, all in view. Pressing it again closes them.
  3. Given I choose a genre, then the list closes and the button shows my choice.
  4. Given I change the age limit, then the list is closed and the genre is "All".
- **Test scenarios:** TC-70, TC-72, TC-73, TC-78.
- **Requirement:** requirement 5.
