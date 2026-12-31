# Analysis: discover-and-my-games

> Functional analysis for work item `discover-and-my-games`, written with the analysis template (`.adf/templates/analysis_template_v1.0.md`).
> Sources: `.adf/project-context.md`, `requirements.md` of this work item, the existing behaviour of the Discover and My Games screens, and the answers of the developer in the analysis session (DEC-001 to DEC-005).
> Nothing is assumed. Unresolved matters are in section 9 and in `analysis-open-questions.md`.

---

## 1. Purpose & Scope

### 1.1 Purpose

The user discovers games one at a time, likes the ones that look fun and finds them again in My Games. The liked games belong to the user: they stay after a restart and after logging in again, and nobody else sees them.

### 1.2 Business Objective

The core idea of the app works and feels reliable: what the user likes is never lost. The lecturer can see a working app with data per user.

### 1.3 In Scope

- Show a game with title, genres, description, PEGI rating and playing time.
- Skip a game, like a game, undo a like, start over.
- Hide liked games on Discover; empty states.
- Load failure of the catalogue and the database badge.
- My Games: show, remove, empty state.
- Keep the likes per user in the database (replaces the memory-only likes).
- Messages when saving, removing or loading likes fails.
- English and Dutch, light and dark mode, screen reader.

### 1.4 Out of Scope

- Detail screen, nicer cards, collections, genre filter, sharing (extras).
- Remembering skipped games (DEC-004).
- Changing the catalogue.
- Liking without a connection (DEC-002).

### 1.5 Actors & Stakeholders

| Actor / Stakeholder | Description |
| --- | --- |
| User | A logged in person who discovers and likes games. |
| Database | Supabase: the catalogue (`games`) and the likes (`liked_games`). |
| Lecturer | Checks that the app works and keeps data per user. |

### 1.6 Assumptions

None. Unclear matters are decisions (section 9).

### 1.7 Constraints

- The catalogue is filled by the developer in Supabase.
- A like needs a connection (DEC-002).
- The login of `login-and-account` must work: the likes belong to the logged in user.
- The table `liked_games` must exist in Supabase before the app can keep likes (created by hand in the SQL editor).

### 1.8 Dependencies

- Work item `login-and-account` (the user, the session).
- Work item `settings-and-profile` (language and appearance used by both screens).

### 1.9 Source Material

- `.adf/project-context.md`, `.adf/work-items/discover-and-my-games/requirements.md`
- Existing code: `app/(app)/index.tsx`, `app/(app)/my-games.tsx`, `src/state/useGameStore.ts`, `src/services/gameService.ts`, `src/components/GameCard.tsx`
- `TESTPLAN.md` section 2 and 3 (TC-09 to TC-15, TC-29, TC-30)
- Architecture: `.adf/architecture/architecture.md`, ADR002, ADR003

### Naming Conventions

`BR-GAM-nnn`, `INV-GAM-nnn`, `AF-GAM-nnn`, `NFR-<CATEGORY>-nnn`, `INT-GAM-nnn`, `OQ-nnn`, `DEC-nnn`. Role `USER`.

---

## 2. Domain Model

### 2.1 Domain Overview

```text
Game (catalogue)
User 1 --- 0..* Like --- 1 Game
```

`Game` belongs to the catalogue and is the same for everyone. `Like` belongs to one user and one game.

### 2.2 Persistent Entities

#### 2.2.1 `Game`

##### Functional Purpose

A videogame the user can discover. Read only for the app.

##### Attributes

| Attribute | Type | Required | Default | Constraints | Functional Meaning |
| --- | --- | ---: | --- | --- | --- |
| `id` | Identifier | Yes | — | Unique | Identifies the game. |
| `title` | String | Yes | — | — | Name of the game. |
| `genres` | List of String | Yes | empty | — | Kinds of game. |
| `platforms` | List of String | Yes | empty | — | Where it can be played. |
| `pegi` | Number | Yes | — | — | Age rating. |
| `description` | String | Yes | — | — | Short text about the game. |
| `playtimeHours` | Number | Yes | — | — | Typical playing time in hours. |

##### Business Invariants

```text
INV-GAM-001
The app never changes a game.
```

#### 2.2.2 `Like`

##### Functional Purpose

The fact that one user likes one game. The liked games of a user are their My Games.

##### Attributes

| Attribute | Type | Required | Default | Constraints | Functional Meaning |
| --- | --- | ---: | --- | --- | --- |
| `user` | Reference to user | Yes | The logged in user | — | Whose like it is. |
| `game` | Identifier of the game | Yes | — | — | The game that is liked. |
| `likedAt` | Date and time | Yes | Now | — | When it was liked. Decides the order (DEC-005). |

##### Relationships

| Related Entity | Relationship | Mandatory | Functional Meaning |
| --- | --- | ---: | --- |
| User (login-and-account) | many : 1 | Yes | The owner. |
| `Game` | many : 1 | Yes | The liked game. |

##### Lifecycle

```text
NONE → LIKED → NONE
```

A like is created by Like and ends with Undo or Remove.

##### Business Invariants

```text
INV-GAM-002
A user has at most one like per game.

INV-GAM-003
A user only ever sees and changes their own likes.
```

---

## 3. Functional Capabilities

### 3.1 ShowGame (CAP-001)

#### Objective

The user sees one game at a time with the facts needed to decide.

#### Capability Trigger

The user opens Discover.

#### Actors

User.

#### Authorization

USER: yes, when logged in.

#### Preconditions

- The catalogue and the likes of the user are loaded.

#### Functional Flow

1. The system shows a spinner while the catalogue and the likes load (BR-GAM-006).
2. The system shows the first game that the user has not liked.
3. The card shows genres, title, description, PEGI rating and playing time.

#### Alternative Flows

```text
AF-GAM-001 — Catalogue cannot be loaded
The user sees "Could not load games" and a "Try again" button.

AF-GAM-002 — No game left
The user sees "No more games" and an explanation (CAP-002).
```

#### Business Rules

```text
BR-GAM-001
Games that the user already liked are not shown on Discover.
```

#### Postconditions

One game is shown.

#### Limits

None.

### 3.2 SkipGame (CAP-002)

#### Objective

The user passes on a game for now.

#### Capability Trigger

The user chooses "Skip".

#### Actors

User.

#### Authorization

USER: yes.

#### Preconditions

A game is shown.

#### Functional Flow

1. The next game is shown.
2. When the last game was skipped, "No more games" is shown with "Start over".
3. "Start over" shows the skipped games again from the first.

#### Alternative Flows

```text
AF-GAM-003 — Everything liked
"No more games" explains that every game is liked and points to My Games. There is no "Start over".
```

#### Business Rules

```text
BR-GAM-002
A skip is only kept for this session. After a restart skipped games come back (DEC-004).
```

#### Postconditions

The next game (or the empty state) is shown. Nothing is saved.

#### Limits

None.

### 3.3 LikeGame (CAP-003)

#### Objective

The user saves a game they like.

#### Capability Trigger

The user chooses "Like".

#### Actors

User, Database.

#### Authorization

USER: yes, for their own likes.

#### Preconditions

A game is shown and there is a connection.

#### Functional Flow

1. The system saves the like for the user.
2. The game is added to My Games, at the top (BR-GAM-004).
3. The user sees "Added to My Games: (title)" with an "Undo" button.
4. The next game is shown.

#### Alternative Flows

```text
AF-GAM-004 — Saving fails
The like is not added. The same game stays. The user sees "Could not save your like. Try again." (DEC-002).

AF-GAM-005 — Already liked
When the database already has this like, it counts as saved. No error.
```

#### Business Rules

```text
BR-GAM-003
The user is only told that a like was saved after the database has saved it (DEC-002).
```

#### Postconditions

Success: one like more. Failure: nothing changed.

#### Limits

None.

### 3.4 UndoLike (CAP-004)

#### Objective

The user takes back the like they just gave.

#### Capability Trigger

The user chooses "Undo".

#### Actors

User, Database.

#### Authorization

USER: yes.

#### Preconditions

A like was just given in this session.

#### Functional Flow

1. The system removes the like.
2. The message disappears and the game is shown again on Discover.

#### Alternative Flows

```text
AF-GAM-006 — Removing fails
The like stays. The user sees "Could not undo your like. Try again." (DEC-002).
```

#### Business Rules

As BR-GAM-003.

#### Postconditions

Success: the like is gone. Failure: unchanged.

#### Limits

Only the last like can be undone here.

### 3.5 ShowMyGames (CAP-005)

#### Objective

The user sees the games they liked.

#### Capability Trigger

The user opens My Games.

#### Actors

User.

#### Authorization

USER: yes, own likes only.

#### Preconditions

Logged in.

#### Functional Flow

1. A spinner is shown while the likes load (DEC-003).
2. The liked games are shown as cards, the newest like first.

#### Alternative Flows

```text
AF-GAM-007 — No liked games
"No games yet" with an explanation.

AF-GAM-008 — Likes cannot be loaded
"Could not load your games" with "Try again" (CAP-008).
```

#### Business Rules

```text
BR-GAM-004
My Games shows the newest like first (DEC-005).
```

#### Postconditions

The list is shown.

#### Limits

None.

### 3.6 RemoveGame (CAP-006)

#### Objective

The user removes a game from My Games.

#### Capability Trigger

The user chooses "Remove" under a game.

#### Actors

User, Database.

#### Authorization

USER: yes.

#### Preconditions

The game is in My Games and there is a connection.

#### Functional Flow

1. The system removes the like.
2. The game leaves My Games and can be shown on Discover again.

#### Alternative Flows

```text
AF-GAM-009 — Removing fails
The game stays. The user sees "Could not remove the game. Try again." (DEC-002).
```

#### Business Rules

As BR-GAM-003.

#### Postconditions

Success: the like is gone. Failure: unchanged.

#### Limits

None.

### 3.7 KeepLikesPerUser (CAP-007)

#### Objective

The likes belong to the user and are never lost or mixed up.

#### Capability Trigger

Logging in, registering, restoring the session, logging out.

#### Actors

User, Database.

#### Authorization

USER: own likes only (INV-GAM-003).

#### Preconditions

None.

#### Functional Flow

1. After logging in, registering or restoring the session the likes of the user are loaded (DEC-003).
2. At logout the likes in memory are cleared.
3. A new user starts with no likes.

#### Alternative Flows

```text
AF-GAM-010 — A save or load finishes after logging out
The answer is ignored and does not end up in the list of the next user.
```

#### Business Rules

```text
BR-GAM-005
The likes survive a restart, logging out and in again, and a change of phone.

BR-GAM-006
While the likes load, Discover and My Games show a spinner, so that a liked game is never shown on Discover for a moment (DEC-003).
```

#### Postconditions

The list in memory belongs to the logged in user only.

#### Limits

None.

### 3.8 HandleLikesLoadFailure (CAP-008)

#### Objective

The user can still use the app when the likes cannot be loaded.

#### Capability Trigger

Loading the likes fails.

#### Actors

User.

#### Authorization

USER: yes.

#### Preconditions

None.

#### Functional Flow

1. My Games shows "Could not load your games" with "Try again".
2. Discover shows all games (BR-GAM-007).
3. "Try again" loads the likes again.

#### Alternative Flows

None.

#### Business Rules

```text
BR-GAM-007
When the likes could not be loaded, Discover does not hide any game (DEC-003).
```

#### Postconditions

The user can continue.

#### Limits

Liking in this situation can fail like any other like (AF-GAM-004).

---

## 4. Validation & Error Behaviour

### 4.1 Validation Principles

- A like, undo or remove is all-or-nothing.
- The user is told when something could not be saved, never the other way round.
- Messages appear in the chosen language and are announced by a screen reader.

### 4.2 Error Categories

| Error Category | Meaning |
| --- | --- |
| TECHNICAL_FAILURE | Saving, removing or loading failed, for example without a connection (AF-GAM-001, 004, 006, 008, 009) |

### 4.3 Partial Failure Behaviour

Not applicable: each action changes one like.

---

## 5. Security & Data Protection

### 5.1 Authentication Requirements

Only a logged in user can see Discover and My Games (`login-and-account`).

### 5.2 Authorization Model

One role, `USER`. The database itself only returns and changes the rows of the logged in user (row level security), so a mistake in the app cannot show other people's likes (INV-GAM-003).

### 5.3 Sensitive Data

| Data | Why it is sensitive | Restriction |
| --- | --- | --- |
| Likes of a user | Show the taste of a person | Only visible to that user |

### 5.4 Audit Requirements

None specified.

### 5.5 Data Retention & Deletion

A like is deleted by Undo or Remove. When an account is deleted its likes are deleted too.

---

## 6. Integrations & External Dependencies

### 6.1 Supabase database (INT-GAM-001)

### Purpose

Read the catalogue and keep the likes.

#### Direction

Inbound (catalogue, likes) and outbound (saving and removing likes).

#### Integration Trigger

Opening Discover, logging in, restoring the session, liking, undoing, removing.

#### Information Exchanged

Game data, and the game identifier of a like.

#### Expected Behaviour

The data is returned or saved.

#### Failure Behaviour

CAP-008, AF-GAM-001, 004, 006, 009.

#### Timing Expectations

None specified.

---

## 7. Business Events

| Event | Triggering Business Fact | Relevant Information | Potential Consumers |
| --- | --- | --- | --- |
| `GameLiked` | The like was saved | game | My Games, Discover |
| `LikeRemoved` | A like was removed (Undo or Remove) | game | My Games, Discover |
| `LikesLoaded` | The likes of the user were loaded | list of games | Discover, My Games |

---

## 8. Non-Functional Requirements

### 8.1 Performance

None specified.

### 8.2 Availability

None specified.

### 8.3 Capacity & Scalability

None specified.

### 8.4 Security

```text
NFR-SEC-001
No secret key is used in the app or the repository.

NFR-SEC-002
Each user can only read and change their own likes, enforced by the database.
```

### 8.5 Auditability

None specified.

### 8.6 Recoverability

None specified.

### 8.7 Observability

None specified.

### 8.8 Accessibility

```text
NFR-ACC-001
Buttons have a label. Messages that appear (like added, errors) are announced by a screen reader.
```

### 8.9 Additional Quality Requirements

```text
NFR-LOC-001
All texts of both screens exist in English and in Dutch.

NFR-USE-001
Both screens work in light and dark mode and are built from the base components.
```

---

## 9. Open Questions & Decisions

| ID | Question / Decision | Status | Decision / Answer | Owner |
| --- | --- | --- | --- | --- |
| DEC-001 | Where are the likes kept? | RESOLVED | In the Supabase database, per user (table `liked_games` with row level security). | Developer |
| DEC-002 | What if saving, undoing or removing a like fails? | RESOLVED | Nothing changes and the user sees a translated message that is announced. No retry in the background. | Developer |
| DEC-003 | When are the likes loaded and what is shown meanwhile? | RESOLVED | After login, register and session restore. Discover and My Games show a spinner. If loading fails, My Games shows an error with "Try again" and Discover shows all games. | Developer |
| DEC-004 | Are skipped games remembered? | RESOLVED | No. A skip lasts for the session. | Developer |
| DEC-005 | In which order does My Games show the games? | RESOLVED | The newest like first. | Developer |

---

## 10. Traceability

| Analysis ID | Source Requirement | Related Architecture | Related Epic / Story | Related Test |
| --- | --- | --- | --- | --- |
| CAP-001, BR-GAM-001, AF-GAM-001, AF-GAM-002 | requirements.md 1, 4, 5 | architecture.md section 13 | — | TESTPLAN.md section 2 |
| CAP-002, BR-GAM-002, AF-GAM-003, DEC-004 | requirements.md 2, 4 | architecture.md section 13 | — | TESTPLAN.md section 2 |
| CAP-003, CAP-004, BR-GAM-003, AF-GAM-004 to 006, DEC-002 | requirements.md 2, 3, 7 | architecture.md section 13, ADR006 | — | TESTPLAN.md TC-11, TC-29, TC-49 |
| CAP-005, CAP-006, BR-GAM-004, AF-GAM-007 to 009, DEC-005 | requirements.md 6, 7 | architecture.md section 13 | — | TESTPLAN.md TC-14, TC-15, TC-30, TC-50, TC-52 |
| CAP-007, BR-GAM-005, BR-GAM-006, AF-GAM-010, INV-GAM-003, DEC-001, DEC-003 | requirements.md 7 | architecture.md section 13, ADR006 | — | TESTPLAN.md TC-40, TC-48, TC-53 |
| CAP-008, BR-GAM-007, AF-GAM-008 | requirements.md 7 | architecture.md section 13 | — | TESTPLAN.md TC-51 |
| NFR-ACC-001, NFR-LOC-001, NFR-USE-001 | requirements.md 8, 9 | architecture.md section 3 | — | TESTPLAN.md section 6 |
