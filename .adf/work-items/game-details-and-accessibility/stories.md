# Stories: game-details-and-accessibility

> Written by the features agent. Sources: `requirements.md`, `analysis.md`, `.adf/architecture/architecture.md` (section 14, ADR008).
> Story numbers continue after `discover-and-my-games` (up to Story_036).

## Epic 1: Game details

### Story_038: Open the details of a game

- **Epic:** Game details
- **Description:** As a user, I want to see all information of a game: by scrolling down on Discover, or by pressing a card in My Games.
- **Acceptance criteria:**
  1. Given a game on Discover, when I scroll down, then I see "About this game" with the full description and tiles for playing time, platforms and age rating.
  2. Given I am in My Games, when I press a card, then the detail screen opens with the same information.
- **Test scenarios:** TC-65, TC-66 (Cypress).

### Story_039: Loading, error and not found

- **Epic:** Game details
- **Description:** As a user, I want to know what happens when the game is loading, cannot be loaded or does not exist.
- **Acceptance criteria:**
  1. Given the game is loading, then I see a spinner.
  2. Given loading fails, then I see "Could not load this game" and "Try again", and after trying again the game.
  3. Given the game does not exist, then I see "Game not found".
- **Test scenarios:** TC-68, TC-69 (Cypress).

### Story_040: Back and platforms on the card

- **Epic:** Game details
- **Description:** As a user, I want to go back from the details, and see the platforms on the cards.
- **Acceptance criteria:**
  1. Given I opened the details, when I press "Back", then I am on the previous screen.
  2. Given a game card, then it shows the platforms next to PEGI and playing time.
- **Test scenarios:** TC-67 (Cypress).

## Epic 2: Look and accessibility

### Story_037: New colour theme

- **Epic:** Look
- **Description:** As a user, I want a recognisable look in light and dark mode, so that the app feels like one product.
- **Acceptance criteria:**
  1. Given any screen, then it uses the red and navy theme in light and dark mode.
  2. Every text and background pair has a contrast of at least 4.5:1.
- **Test scenarios:** TC-70 (manual), contrast script.

### Story_041: Headings, labels and touch targets

- **Epic:** Accessibility
- **Description:** As a user of a screen reader, I want titles, cards and buttons to be announced clearly.
- **Acceptance criteria:**
  1. Screen titles are announced as headings.
  2. A game card is read as "Open details of (title). PEGI x, y hours.".
  3. Buttons, checkboxes and the back button are at least 44 points high.
- **Test scenarios:** TC-71 (manual).

### Story_042: TalkBack check of every screen

- **Epic:** Accessibility
- **Description:** As the developer, I want to check every screen with TalkBack and fix what I find.
- **Acceptance criteria:**
  1. Every screen is checked with TalkBack and the gaps found are fixed or written down.
- **Test scenarios:** TC-71, TC-47 (manual, phone).

## Epic 3: Quality of the code

### Story_043: Unit tests

- **Epic:** Quality
- **Description:** As the developer, I want unit tests of the pure logic, so that a change is noticed fast.
- **Acceptance criteria:**
  1. The email and name checks have unit tests.
  2. `withTimeout` has unit tests for success, failure and time out.
- **Test scenarios:** TC-72, TC-73 (`npm run unit`).

### Story_044: Pre-commit hook

- **Epic:** Quality
- **Description:** As the developer, I want the unit tests to run before every commit.
- **Acceptance criteria:**
  1. Given a failing unit test, when I commit, then the commit is stopped.
- **Test scenarios:** TC-74 (manual).

### Story_045: Comments on the `as` assumptions

- **Epic:** Quality
- **Description:** As the developer, I want every `as` in the code to have a comment, as the development guidelines say.
- **Acceptance criteria:**
  1. The `as keyof typeof styles` in Stack, Row and Divider has a comment that explains why it is safe.
- **Test scenarios:** Code review.

## Epic 4: Images and swiping

### Story_046: Game images

- **Epic:** Images and swiping
- **Description:** As a user, I want to see an image of the game, so that the app is nice to look at and I recognise a game.
- **Acceptance criteria:**
  1. Given a game has an image in the app (or a link in the database), then the image is shown on the card (Discover, My Games) and on the detail screen, in the same wide shape for every game, without being cut off.
  2. Given a game has no image and no working link, then a coloured block with the first letter of the title is shown and the app keeps working.
  3. The image is not read out by a screen reader (the title is).
- **Test scenarios:** TC-76 and TC-77 (manual).

### Story_047: Swipe to like or skip

- **Epic:** Images and swiping
- **Description:** As a user, I want to swipe the card right to like and left to skip, so that it is fast and feels natural.
- **Acceptance criteria:**
  1. Given a game on Discover, when I swipe the card to the right far enough, then the game is liked, as with the Like button.
  2. When I swipe it to the left far enough, then the game is skipped, as with the Skip button.
  3. When I let go before that, then the card goes back.
  4. A vertical movement scrolls the page and does not swipe.
  5. The Like and Skip buttons keep working.
- **Test scenarios:** TC-75 (manual, phone). The buttons are tested by TC-10 and TC-11 (Cypress).

