# Stories: profile-and-setup

> Sources: `requirements.md`, `.adf/architecture/architecture.md` (section 16).
> Story numbers continue after `more-games-and-preferences` (up to Story_051).

## Epic 1: Profile

### Story_052: Statistics on the profile

- **Epic:** Profile
- **Description:** As a user, I want to see what I like on my profile.
- **Acceptance criteria:**
  1. Given I liked games, then the profile shows the number of liked games, my favourite genre and the highest PEGI of my liked games.
  2. Given I liked no games, then the number is 0 and the genre and the PEGI show a dash.
  3. Given the language is Dutch, then the texts and the genre are in Dutch.
  4. Given two genres come up equally often, then the genre that comes first in the alphabet is shown.
- **Test scenarios:** TC-83 (unit), TC-84, TC-88.
- **Requirement:** requirements 2 and 3.

### Story_055: Profile as a tab, with Settings inside

- **Epic:** Profile
- **Description:** As a user, I want Settings to be part of my profile and not a tab.
- **Acceptance criteria:**
  1. Given I am logged in, then the tab bar shows Discover, My Games and Profile.
  2. Given the profile, then I see my initials, name and email, the statistics, the two games I liked last (each opens its details) and the rows "Discovering for ..." and "Settings".
  3. Given I press "Settings", then Settings opens with a back button that brings me back to the profile.
- **Test scenarios:** TC-91, TC-93.
- **Requirement:** requirements 1, 2, 4 and 5.

## Epic 2: Who the games are for

### Story_053: Choose who the games are for

- **Epic:** Who the games are for
- **Description:** As a user, I want to say at the start if I look for games for myself or for my child.
- **Acceptance criteria:**
  1. Given I log in for the first time on this phone, then I see "Who are you finding games for?" with "For myself", "For my child" and "Start exploring" before the tabs.
  2. Given I choose "For myself" and press "Start exploring", then the age limit is PEGI 18 and I see the tabs.
  3. Given I choose "For my child", then I can choose the age and I see which PEGI it means.
  4. Given I press "Start exploring", then the games above that PEGI are not shown on Discover.
- **Test scenarios:** TC-85, TC-86, TC-88.
- **Requirement:** requirements 6 and 7.

### Story_057: The age of a child gives the PEGI

- **Epic:** Who the games are for
- **Description:** As a parent, I want to give the age of my child and not a PEGI number.
- **Acceptance criteria:**
  1. Given "For my child", then the age starts at 10 and I can change it from 3 to 17 with a minus and a plus button.
  2. Given the age, then the PEGI is 3 under 7, 7 from 7, 12 from 12 and 16 from 16, and the text under the age says it.
- **Test scenarios:** TC-89 (unit), TC-90.
- **Requirement:** requirement 7.

### Story_054: Ask once and change later

- **Epic:** Who the games are for
- **Description:** As a user, I do not want to answer the question again at every start, and I want to change my mind.
- **Acceptance criteria:**
  1. Given I answered, then the question is not asked again after a refresh, a restart or a new login on this phone.
  2. Given I change the age limit in Settings, then the games follow it (Story_042).
  3. Given I press "Reset settings", then my answer and my age limit stay.
- **Test scenarios:** TC-87, TC-70, TC-71.
- **Requirement:** requirement 9.

### Story_056: Open the question again

- **Epic:** Who the games are for
- **Description:** As a user, I want to change who the games are for without looking in Settings.
- **Acceptance criteria:**
  1. Given Discover, then a button at the top says "For myself" or "For my child". When I press it the question opens with my choice selected.
  2. Given the profile, then the row "Discovering for ..." opens the same question.
  3. Given I choose and press "Start exploring", then I go back and the button, the row and the age limit show my new choice.
- **Test scenarios:** TC-92.
- **Requirement:** requirement 8.

## Epic 3: Profile picture

### Story_058: Change the profile picture

- **Epic:** Profile picture
- **Description:** As a user, I want my own picture on my profile.
- **Acceptance criteria:**
  1. Given the profile, then the button "Change photo" shows "Take a photo" and "Choose from gallery".
  2. Given I take a photo or choose one, then I can make it square and it replaces my initials in the round picture.
  3. Given I refuse the permission for the camera, then I see a message and my picture stays as it was.
  4. Given I close the picture selection without choosing, then nothing changes.
- **Test scenarios:** TC-94, TC-95.
- **Requirement:** requirements 10 and 11.

### Story_059: Keep and remove the picture

- **Epic:** Profile picture
- **Description:** As a user, I want my picture to stay, and to remove it when I want.
- **Acceptance criteria:**
  1. Given I have a picture, then it is still there after I close and open the app.
  2. Given another user logs in on the same phone, then that user sees the initials or their own picture.
  3. Given I have a picture, then "Remove photo" is shown and brings back the initials. Without a picture the button is not shown.
- **Test scenarios:** TC-95.
- **Requirement:** requirement 12.
