# Stories: game-details-and-accessibility

> Written by the features agent. Sources: `requirements.md`, `analysis.md`, `.adf/architecture/architecture.md` (section 14, ADR008).
> Story numbers continue after `discover-and-my-games` (up to Story_036).

## Epic 1: Game details

### Story_038: Open the details of a game

- **Epic:** Game details
- **Description:** As a user, I want to press a game card to see all information of the game.
- **Acceptance criteria:**
  1. Given I am on Discover or My Games, when I press a card, then the detail screen opens.
  2. Then I see title, genres, platforms, PEGI rating, playing time and the full description.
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
- **Description:** As the developer, I want the type check and the unit tests to run before every commit.
- **Acceptance criteria:**
  1. Given a type error or a failing unit test, when I commit, then the commit is stopped.
- **Test scenarios:** TC-74 (manual).

### Story_045: Comments on the `as` assumptions

- **Epic:** Quality
- **Description:** As the developer, I want every `as` in the code to have a comment, as the development guidelines say.
- **Acceptance criteria:**
  1. The `as keyof typeof styles` in Stack, Row and Divider has a comment that explains why it is safe.
- **Test scenarios:** Code review.

