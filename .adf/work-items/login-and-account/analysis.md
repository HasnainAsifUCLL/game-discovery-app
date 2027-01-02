# Analysis: login-and-account

> Functional analysis for work item `login-and-account`, written with the analysis template (`.adf/templates/analysis_template_v1.0.md`).
> Sources: `.adf/project-context.md`, `.adf/work-items/login-and-account/requirements.md`, the existing behaviour of the app, and the answers the developer gave in the analysis session (recorded as DEC-001 to DEC-006).
> Nothing in this document is assumed. Unresolved matters are listed in section 9 and in `analysis-open-questions.md`.

---

## 1. Purpose & Scope

### 1.1 Purpose

Game Discovery needs accounts so that the app knows who is using it, keeps the user logged in between visits and keeps the app screens away from people who are not logged in. This analysis describes how a user registers, logs in, stays logged in and logs out.

### 1.2 Business Objective

A person can create an account and use it to enter the app. The lecturer can log in with a test account. Later work items (likes per user, profile) build on this account.

### 1.3 In Scope

- Register with a name, an email address and a password.
- Log in with an email address and a password.
- Stay logged in after the app is restarted.
- Log out.
- Keep every screen except login and register closed to users who are not logged in.
- Messages for failed attempts, in English and in Dutch.
- A test account that is described in the README.
- Screen reader support and enough contrast for the screens of this work item.

### 1.4 Out of Scope

- Forgot password and password reset (DEC-001).
- Changing the email address or the password.
- Deleting an account.
- Logging in with other providers (Google, Apple, ...).
- Roles other than a normal user.
- The profile name screen in Settings (belongs to `settings-and-profile`), except that registering sets the name.

### 1.5 Actors & Stakeholders

| Actor / Stakeholder | Description |
| --- | --- |
| Visitor | A person who is not logged in. Can only see the login and register screens. |
| User | A person who is logged in. Can use all screens of the app. |
| Developer | Creates and maintains the test account. |
| Lecturer | Logs in with the test account to assess the app. |

### 1.6 Assumptions

None. Matters that were unclear are recorded as decisions (section 9) or as open questions.

### 1.7 Constraints

- Accounts are managed by the hosted Supabase project (project-context). Email and password are the only way to log in.
- Email confirmation is switched off in that project. A user is logged in directly after registering (DEC-006).
- The app is delivered as an Android .apk and also runs on the web (project-context).

### 1.8 Dependencies

- The Supabase project must be reachable (see INT-AUTH-001).
- The README must contain the test account (requirement 7).

### 1.9 Source Material

- `.adf/project-context.md`
- `.adf/work-items/login-and-account/requirements.md`
- Existing behaviour of the app, as read from the code: `app/login.tsx`, `app/register.tsx`, `app/(app)/_layout.tsx`, `src/services/authService.ts`, `src/state/useAuthStore.ts`, `src/i18n/translations.ts`
- `TESTPLAN.md` (test account and cases TC-01 and following)

### Naming Conventions

The conventions of the template are used: `BR-AUTH-nnn` business rules, `INV-AUTH-nnn` invariants, `AF-AUTH-nnn` alternative flows, `NFR-<CATEGORY>-nnn` quality requirements, `OQ-nnn` open questions, `DEC-nnn` decisions, `INT-AUTH-nnn` integrations, role `USER`.

---

## 2. Domain Model

### 2.1 Domain Overview

```text
User 1 --- 0..1 Session
```

A `User` is a person with an account. A `Session` is the period in which that person is logged in on one device.

### 2.2 Persistent Entities

#### 2.2.1 `User`

##### Functional Purpose

Represents a person who registered and can log in. The account itself is kept by the Supabase project. The app keeps no copy of the password.

##### Attributes

| Attribute | Type | Required | Default | Constraints | Functional Meaning |
| --- | --- | ---: | --- | --- | --- |
| `name` | String | Yes | — | Not empty after trimming spaces. Can be changed later in Settings. | The name shown for the user. |
| `email` | String | Yes | — | Unique per account. Valid form: text, `@`, a domain with a dot, no spaces (DEC-002). | How the user identifies the account when logging in. |
| `password` | String | Yes | — | At least 6 characters (DEC-003). Never shown after it is entered. | Secret the user needs to log in. |

##### Relationships

| Related Entity | Relationship | Mandatory | Functional Meaning |
| --- | --- | ---: | --- |
| `Session` | 1 : 0..1 | No | A logged in user has one active session on a device. |

##### Lifecycle

```text
(no account) → REGISTERED
```

There is no deactivation or deletion in this work item. If an account has no name, the part of the email address before the `@` is shown as the name (DEC-005).

##### Business Invariants

```text
INV-AUTH-001
An email address belongs to at most one account.

INV-AUTH-002
An account always has an email address and a password.
```

#### 2.2.2 `Session`

##### Functional Purpose

Represents that a user is logged in on this device, so the user does not have to log in again after restarting the app.

##### Attributes

| Attribute | Type | Required | Default | Constraints | Functional Meaning |
| --- | --- | ---: | --- | --- | --- |
| `user` | User | Yes | — | — | The person who is logged in. |
| `state` | SessionState | Yes | `ACTIVE` | `ACTIVE`, `ENDED` | Whether the user is still logged in. |

##### Relationships

| Related Entity | Relationship | Mandatory | Functional Meaning |
| --- | --- | ---: | --- |
| `User` | 1 : 1 | Yes | The session belongs to one user. |

##### Lifecycle

```text
ACTIVE → ENDED
```

A session starts when the user registers or logs in. It ends when the user logs out, or when it cannot be restored when the app starts (DEC-004).

##### Business Invariants

```text
INV-AUTH-003
A session is stored on the device of the user only, and is removed when it ends.
```

---

## 3. Functional Capabilities

### 3.1 RegisterUser (CAP-001)

#### Objective

A visitor creates an account and is logged in.

#### Capability Trigger

The visitor chooses "Create an account" on the login screen, fills in the form and confirms.

#### Actors

Visitor.

#### Authorization

| Role / Actor | Allowed | Conditions |
| --- | ---: | --- |
| Visitor | Yes | Not logged in |
| USER | No | Already logged in |

#### Preconditions

- The visitor is not logged in.

#### Functional Flow

1. The visitor enters a name, an email address and a password.
2. The system checks the input.
3. The system creates the account.
4. The visitor is logged in and sees the Discover screen.

#### Alternative Flows

```text
AF-AUTH-001 — Invalid input
If the name is empty, the email address is not valid or the password is too short, the field shows a message and no account is created.

AF-AUTH-002 — Email address already registered
The visitor is told that the email address is already in use. No account is created.

AF-AUTH-003 — No connection
The visitor is told there is no connection and can try again. No account is created.
```

#### Business Rules

```text
BR-AUTH-001
The name is mandatory and must not consist of spaces only.

BR-AUTH-002
The email address must have the form text@domain.tld with no spaces (DEC-002).

BR-AUTH-003
The password must have at least 6 characters (DEC-003).

BR-AUTH-004
An email address can be registered only once (INV-AUTH-001).
```

#### Postconditions

- Success: the account exists and a session is ACTIVE.
- Failure: no account and no session are created.

#### Limits

None specified.

### 3.2 LogInUser (CAP-002)

#### Objective

A visitor enters the app with an existing account.

#### Capability Trigger

The visitor fills in the login form and confirms.

#### Actors

Visitor.

#### Authorization

| Role / Actor | Allowed | Conditions |
| --- | ---: | --- |
| Visitor | Yes | Not logged in |

#### Preconditions

- The account exists.

#### Functional Flow

1. The visitor enters the email address and the password.
2. The system checks the input.
3. The system checks the account.
4. The visitor is logged in and sees the Discover screen.

#### Alternative Flows

```text
AF-AUTH-004 — Invalid input
If the email address is not valid or the password is empty, the field shows a message.

AF-AUTH-005 — Wrong email address or password
The visitor is told the combination is wrong. The message does not say which of the two is wrong.

AF-AUTH-006 — No connection
The visitor is told there is no connection and stays on the login screen (DEC-005).
```

#### Business Rules

```text
BR-AUTH-005
Only a correct combination of email address and password gives a session.

BR-AUTH-006
The email address is checked with the same rule as at registration (BR-AUTH-002).
```

#### Postconditions

- Success: a session is ACTIVE.
- Failure: no session is created and the visitor stays on the login screen.

#### Limits

None specified.

### 3.3 RestoreSession (CAP-003)

#### Objective

A user who was logged in stays logged in after the app is closed and opened again.

#### Capability Trigger

The app starts.

#### Actors

User.

#### Authorization

| Role / Actor | Allowed | Conditions |
| --- | ---: | --- |
| USER | Yes | A stored session exists |

#### Preconditions

- The user has logged in or registered on this device before and has not logged out.

#### Functional Flow

1. The app starts and shows a loading indicator.
2. The system restores the stored session.
3. The user sees the Discover screen without logging in again.

#### Alternative Flows

```text
AF-AUTH-007 — Session cannot be restored
The user is taken to the login screen and is told the session has expired.

AF-AUTH-008 — No stored session
The visitor sees the login screen.
```

#### Business Rules

```text
BR-AUTH-007
A user stays logged in until the user logs out or the session cannot be restored (DEC-004). No fixed duration is specified.
```

#### Postconditions

- The user is logged in, or sees the login screen.

#### Limits

The behaviour of a restart without a connection is not known (OQ-001).

### 3.4 LogOutUser (CAP-004)

#### Objective

A user ends the session on this device.

#### Capability Trigger

The user chooses "Log out" on the Settings screen.

#### Actors

User.

#### Authorization

| Role / Actor | Allowed | Conditions |
| --- | ---: | --- |
| USER | Yes | Logged in |

#### Preconditions

- The user is logged in.

#### Functional Flow

1. The user chooses "Log out".
2. The session ends and is removed from the device.
3. The login screen is shown.

#### Alternative Flows

```text
AF-AUTH-009 — Logging out fails
The user stays logged in and is told that logging out failed. Known gap: the app does not show this message yet, a failed logout is not reported to the user.
```

#### Business Rules

```text
BR-AUTH-008
After logging out, the liked games kept in memory are cleared, so the next user does not see them.
```

#### Postconditions

- The session is ENDED and the login screen is shown.

#### Limits

None specified.

### 3.5 ProtectScreens (CAP-005)

#### Objective

Only logged in users can see the app screens.

#### Capability Trigger

Any attempt to open a screen of the app.

#### Actors

Visitor, User.

#### Authorization

| Role / Actor | Allowed | Conditions |
| --- | ---: | --- |
| USER | Yes | All screens |
| Visitor | No | Only login and register |

#### Preconditions

None.

#### Functional Flow

1. A person opens a screen.
2. If the person is logged in, the screen is shown.
3. If not, the login screen is shown instead.

#### Alternative Flows

None.

#### Business Rules

```text
BR-AUTH-009
Discover, My Games and Settings are only visible to a logged in user.
```

#### Postconditions

None.

#### Limits

None specified.

---

## 4. Validation & Error Behaviour

### 4.1 Validation Principles

- Input is checked before it is sent. The field that is wrong shows the message.
- A rejected request does not change anything: no account and no session.
- Messages are shown in the language the user chose (English or Dutch).
- Messages do not reveal whether an email address has an account, except at registration (AF-AUTH-002).

### 4.2 Error Categories

| Error Category | Meaning |
| --- | --- |
| VALIDATION_ERROR | The input does not satisfy BR-AUTH-001 to BR-AUTH-003 |
| CONFLICT | The email address is already registered (AF-AUTH-002) |
| BUSINESS_RULE_VIOLATION | The email address and password do not match (AF-AUTH-005) |
| TECHNICAL_FAILURE | No connection or another failure (AF-AUTH-003, AF-AUTH-006, AF-AUTH-009) |

### 4.3 Partial Failure Behaviour

Every operation is all-or-nothing and can be tried again.

---

## 5. Security & Data Protection

### 5.1 Authentication Requirements

All screens except login and register require authentication (BR-AUTH-009).

### 5.2 Authorization Model

There is one role, `USER`. A visitor has no role.

### 5.3 Sensitive Data

| Data | Why it is sensitive | Restriction |
| --- | --- | --- |
| Password | Gives access to the account | Not shown after entering, never stored by the app |
| Session | Gives access without a password | Stored on the device only, in secure storage (NFR-SEC-001) |
| Email address | Personal data | Shown only to the user whose account it is |

### 5.4 Audit Requirements

None specified.

### 5.5 Data Retention & Deletion

The session is removed on logout. Account deletion is out of scope.

---

## 6. Integrations & External Dependencies

### 6.1 Supabase Auth (INT-AUTH-001)

### Purpose

Keeps the accounts and checks email address and password.

#### Direction

Bidirectional.

#### Integration Trigger

Registering, logging in, restoring the session and logging out.

#### Information Exchanged

Name, email address and password go to the service. The service returns whether the attempt worked and who the user is.

#### Expected Behaviour

Correct input gives a session. Wrong input gives a rejection that the app turns into a clear message.

#### Failure Behaviour

If the service cannot be reached, the user sees a "no connection" message (AF-AUTH-003, AF-AUTH-006). If the service is not configured in the app, the user sees that the app is not connected to the database.

#### Timing Expectations

None specified.

---

## 7. Business Events

| Event | Triggering Business Fact | Relevant Information | Potential Consumers |
| --- | --- | --- | --- |
| `UserRegistered` | A visitor created an account | name, email | — |
| `UserLoggedIn` | A visitor logged in | user | The app screens (open) |
| `UserLoggedOut` | A user logged out | — | The liked games (cleared, BR-AUTH-008) |
| `SessionExpired` | A stored session could not be restored | — | The login screen (message) |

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
On the phone the session is stored in the secure storage of the device.

NFR-SEC-002
No secret key (such as a service-role key) is used in the app or the repository. Only the public Supabase URL and publishable key are used.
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
Every input, button and the loading indicator on the login and register screens has a label a screen reader reads, and error messages are announced.

NFR-ACC-002
The colour of error messages has a contrast ratio of at least 4.5:1 with the background, in light and in dark mode.
```

### 8.9 Additional Quality Requirements

```text
NFR-LOC-001
All messages and labels of this work item exist in English and in Dutch.

NFR-USE-001
The screens follow the chosen light or dark appearance.
```

---

## 9. Open Questions & Decisions

| ID | Question / Decision | Status | Decision / Answer | Owner |
| --- | --- | --- | --- | --- |
| DEC-001 | Is forgot password needed? | RESOLVED | No. Out of scope for this assignment. Noted as a known limitation and a later feature (January 2027), because it needs an email setup in Supabase. | Developer |
| DEC-002 | When is an email address valid? | RESOLVED | The form text@domain.tld with no spaces. The app currently only checks for an `@`, so this is a change to build later. Supabase still does the final check. | Developer |
| DEC-003 | Which password rules apply? | RESOLVED | At least 6 characters and nothing else, equal to the Supabase rule. | Developer |
| DEC-004 | How long does a user stay logged in? | RESOLVED | Until logging out, or until the session cannot be restored. Then the login screen with a message. No fixed duration is specified. | Developer |
| DEC-005 | What happens without internet, and what is the name at registration? | RESOLVED | Logging in or registering without a connection shows a "no connection" message. The name is mandatory at registration and can be changed in Settings. If a name is missing, the part of the email address before the `@` is shown. | Developer |
| DEC-006 | Is email confirmation needed? | RESOLVED | No. It is switched off, and a user is logged in directly after registering. | Developer |
| OQ-001 | What happens when the app starts without a connection while a session is stored: does the user stay logged in or go to the login screen? | RESOLVED | The user stays logged in (TC-41 passed on the phone). | Developer |

---

## 10. Traceability

| Analysis ID | Source Requirement | Related Architecture | Related Epic / Story | Related Test |
| --- | --- | --- | --- | --- |
| CAP-001, BR-AUTH-001 to BR-AUTH-004, AF-AUTH-001 to AF-AUTH-003 | requirements.md 1, 3 | — | — | TESTPLAN.md section 1 |
| CAP-002, BR-AUTH-005, BR-AUTH-006, AF-AUTH-004 to AF-AUTH-006 | requirements.md 2, 3 | — | — | TESTPLAN.md section 1 |
| CAP-003, BR-AUTH-007, AF-AUTH-007, AF-AUTH-008, OQ-001 | requirements.md 4 | — | — | TESTPLAN.md section 1 |
| CAP-004, BR-AUTH-008, AF-AUTH-009 | requirements.md 5 | — | — | TESTPLAN.md section 1 |
| CAP-005, BR-AUTH-009 | requirements.md 6 | — | — | TESTPLAN.md section 1 |
| INT-AUTH-001, NFR-SEC-001, NFR-SEC-002 | requirements.md 4, project-context | — | — | — |
| Test account | requirements.md 7 | — | — | TESTPLAN.md (test account) |
| NFR-ACC-001, NFR-ACC-002, NFR-LOC-001, NFR-USE-001 | requirements.md 3, 8 | — | — | TESTPLAN.md section 6 |
