# Stories: profile-and-setup

> Sources: `requirements.md`, `.adf/architecture/architecture.md` (section 16).
> Story numbers continue after `more-games-and-preferences` (up to Story_051).

## Epic 1: Profile

### Story_052: Statistics in Settings

- **Epic:** Profile
- **Description:** As a user, I want to see what I like in my profile.
- **Acceptance criteria:**
  1. Given I liked games, then Settings shows "Games you liked: <number>", "Favourite genre: <genre>" and "Highest age rating you liked: PEGI <number>".
  2. Given I liked no games, then Settings shows that I can like games on Discover to see my statistics.
  3. Given the language is Dutch, then the texts and the genre are in Dutch.
  4. Given two genres come up equally often, then the genre that comes first in the alphabet is shown.
- **Test scenarios:** TC-83 (unit), TC-84, TC-88.
- **Requirement:** requirements 1 to 3.

## Epic 2: First question

### Story_053: Choose who the games are for

- **Epic:** First question
- **Description:** As a user, I want to say at the start if I look for games for myself or for my child.
- **Acceptance criteria:**
  1. Given I log in for the first time on this phone, then I see "Who are you finding games for?" with "For myself" and "For my child" before the tabs.
  2. Given I choose "For myself", then the age limit is PEGI 18 and I see the tabs.
  3. Given I choose "For my child", then the age limit is PEGI 7, games above it are not shown on Discover, and I see the tabs.
- **Test scenarios:** TC-85, TC-86, TC-88.
- **Requirement:** requirements 4 and 5.

### Story_054: Ask once and change later

- **Epic:** First question
- **Description:** As a user, I do not want to answer the question again, and I want to change my mind.
- **Acceptance criteria:**
  1. Given I answered, then the question is not asked again after a refresh, a restart or a new login on this phone.
  2. Given I answered, then I can change the age limit in Settings (Story_042).
  3. Given I press "Reset settings", then my answer and my age limit stay.
- **Test scenarios:** TC-87, TC-70, TC-71.
- **Requirement:** requirements 5 and 6.
