# Analysis: settings-and-notifications

> Functional analysis for work item `settings-and-notifications`, written with the analysis template (`.adf/templates/analysis_template_v1.0.md`).
> Sources: `.adf/project-context.md`, `requirements.md` of this work item, the existing behaviour of the app, and the answers of the developer in the analysis session (DEC-001 to DEC-005).
> Nothing is assumed. Unresolved matters are in section 9 and in `analysis-open-questions.md`.

---

## 1. Purpose & Scope

### 1.1 Purpose

The user needs a Settings screen to manage the profile name and a few settings of the app: appearance, language and a daily reminder. This work item also contains the two native features of the assignment: the app follows the dark mode and the language of the phone (settings takeover), and it can show notifications.

### 1.2 Business Objective

The app adapts to the phone and the user, and it gently reminds the user to come back. The lecturer can see two native features and a working settings screen.

### 1.3 In Scope

- Show email address and name, and change the name.
- Choose the appearance (same as the phone, light, dark).
- Choose the language (same as the phone, English, Dutch).
- Follow the dark mode and the language of the phone.
- Switch a daily reminder on and off, and send a test notification.
- Handle a denied notification permission, also when it is withdrawn later.
- Show an explanation on the web, where notifications are not available.
- Reset the settings.
- Consistency with the rest of the app and use with a screen reader.

### 1.4 Out of Scope

- Logging out (work item `login-and-account`).
- Changing the email address or the password.
- Choosing the time of the reminder. It is fixed at 18:00.
- Settings kept per user (DEC-004).
- Other kinds of notifications and notifications from a server (push).

### 1.5 Actors & Stakeholders

| Actor / Stakeholder | Description |
| --- | --- |
| User | A logged in person who changes the settings. |
| Phone | Gives the dark mode, the language and the notification permission, and shows the notifications. |
| Lecturer | Checks the settings screen and the native features. |

### 1.6 Assumptions

None. Unclear matters are decisions (section 9) or open questions.

### 1.7 Constraints

- The settings are kept on the device (DEC-004). They survive a restart.
- The name is kept in the account at Supabase.
- Notifications exist only in the phone app. The web version shows an explanation (project-context).
- The daily reminder time is fixed at 18:00 and the test notification arrives after 5 seconds.

### 1.8 Dependencies

- Work item `login-and-account`: the user must be logged in to open Settings.
- The permission for notifications given by the phone.

### 1.9 Source Material

- `.adf/project-context.md`, `.adf/work-items/settings-and-notifications/requirements.md`
- Existing behaviour from the code: `app/(app)/settings.tsx`, `src/state/useSettingsStore.ts`, `src/services/notificationService.native.ts`, `src/services/notificationService.ts`, `src/hooks/useColors.ts`, `src/hooks/useTranslation.ts`, `src/services/authService.ts` (`updateName`)
- `TESTPLAN.md` sections 4 to 6 (cases TC-16 to TC-30)
- Architecture: `.adf/architecture/architecture.md`, ADR005

### Naming Conventions

The conventions of the template are used: `BR-SET-nnn`, `INV-SET-nnn`, `AF-SET-nnn`, `NFR-<CATEGORY>-nnn`, `INT-SET-nnn`, `OQ-nnn`, `DEC-nnn`. Role `USER`.

---

## 2. Domain Model

### 2.1 Domain Overview

```text
User 1 --- 1 Profile (name)
Device 1 --- 1 Settings
Settings 1 --- 0..1 DailyReminder
```

`Profile` belongs to the account. `Settings` and `DailyReminder` belong to the device (DEC-004).

### 2.2 Persistent Entities

#### 2.2.1 `Profile`

##### Functional Purpose

The name of the logged in user, shown in the app. It is kept in the account.

##### Attributes

| Attribute | Type | Required | Default | Constraints | Functional Meaning |
| --- | --- | ---: | --- | --- | --- |
| `name` | String | Yes | — | After trimming spaces: not empty and at most 50 characters (DEC-003) | The name shown for the user. |

##### Relationships

| Related Entity | Relationship | Mandatory | Functional Meaning |
| --- | --- | ---: | --- |
| User (login-and-account) | 1 : 1 | Yes | The name of that user. |

##### Lifecycle

None. The name can be changed at any time.

##### Business Invariants

```text
INV-SET-001
The name of a logged in user is never empty and never longer than 50 characters.
```

#### 2.2.2 `Settings`

##### Functional Purpose

The choices of the user for this device.

##### Attributes

| Attribute | Type | Required | Default | Constraints | Functional Meaning |
| --- | --- | ---: | --- | --- | --- |
| `appearance` | Appearance | Yes | `SYSTEM` | `SYSTEM`, `LIGHT`, `DARK` | How the app looks. `SYSTEM` follows the phone. |
| `language` | LanguageChoice | Yes | `SYSTEM` | `SYSTEM`, `EN`, `NL` | The language of all texts. `SYSTEM` follows the phone (Dutch if the phone is Dutch, otherwise English). |
| `isReminderEnabled` | Boolean | Yes | `false` | — | Whether the daily reminder is switched on. |

##### Relationships

None.

##### Lifecycle

None. Each value can be changed at any time and goes back to its default on reset.

##### Business Invariants

```text
INV-SET-002
The settings are kept after the app is closed and opened again.

INV-SET-003
The reminder can only be on while the permission for notifications is granted.
```

#### 2.2.3 `DailyReminder`

##### Functional Purpose

A notification that appears every day at 18:00 and invites the user to come back to the app.

##### Attributes

| Attribute | Type | Required | Default | Constraints | Functional Meaning |
| --- | --- | ---: | --- | --- | --- |
| `time` | Time | Yes | 18:00 | Fixed | The time of day the notification appears. |
| `text` | String | Yes | — | In the language chosen at that moment (DEC-001) | Title and text of the notification. |

##### Relationships

| Related Entity | Relationship | Mandatory | Functional Meaning |
| --- | --- | ---: | --- |
| `Settings` | 0..1 : 1 | No | Exists only when `isReminderEnabled` is true. |

##### Lifecycle

```text
NONE → PLANNED → NONE
```

It is planned when the reminder is switched on and cancelled when it is switched off, when the settings are reset, or when the permission is found to be withdrawn. It is planned again when the language changes (DEC-001).

##### Business Invariants

```text
INV-SET-004
There is at most one planned daily reminder.
```

---

## 3. Functional Capabilities

### 3.1 ChangeName (CAP-001)

#### Objective

The user changes the name shown in the app.

#### Capability Trigger

The user edits the name and chooses "Save name".

#### Actors

User.

#### Authorization

| Role / Actor | Allowed | Conditions |
| --- | ---: | --- |
| USER | Yes | Logged in |

#### Preconditions

- The user is logged in and has a connection.

#### Functional Flow

1. The user changes the name and saves.
2. The system checks the name.
3. The name is saved in the account.
4. The user sees that it was saved, and the new name is shown.

#### Alternative Flows

```text
AF-SET-001 — Empty name
The name field shows a message and nothing is saved.

AF-SET-002 — Name too long
The name field shows a message and nothing is saved.

AF-SET-003 — Saving fails
The user sees a translated error message and the old name stays.
```

#### Business Rules

```text
BR-SET-001
The name is mandatory and not only spaces.

BR-SET-002
The name has at most 50 characters (DEC-003). The same rule applies when registering.

BR-SET-003
The saved name is shown again after a refresh or restart.
```

#### Postconditions

- Success: the account has the new name.
- Failure: the name is unchanged.

#### Limits

Maximum 50 characters.

### 3.2 ChooseAppearance (CAP-002)

#### Objective

The user decides whether the app is light, dark or like the phone.

#### Capability Trigger

The user selects an option under "Appearance".

#### Actors

User.

#### Authorization

USER: yes, when logged in.

#### Preconditions

None.

#### Functional Flow

1. The user selects light, dark or same as the phone.
2. The app changes at once, without a restart.
3. The choice is kept.

#### Alternative Flows

None.

#### Business Rules

```text
BR-SET-004
With the choice SYSTEM the app follows the dark mode of the phone (CAP-004).

BR-SET-005
With the choice LIGHT or DARK the app ignores the dark mode of the phone.
```

#### Postconditions

The appearance is the chosen one and is kept.

#### Limits

None.

### 3.3 ChooseLanguage (CAP-003)

#### Objective

The user decides in which language the app speaks.

#### Capability Trigger

The user selects an option under "Language".

#### Actors

User.

#### Authorization

USER: yes, when logged in.

#### Preconditions

None.

#### Functional Flow

1. The user selects same as the phone, English or Dutch.
2. All texts change at once, without a restart.
3. If the daily reminder is on, it is planned again in the new language (BR-SET-007).
4. The choice is kept.

#### Alternative Flows

None.

#### Business Rules

```text
BR-SET-006
With the choice SYSTEM the app uses Dutch if the phone is set to Dutch, and English otherwise.

BR-SET-007
When the language changes while the reminder is on, the reminder is planned again with the text in the new language (DEC-001).
```

#### Postconditions

The language is the chosen one and is kept.

#### Limits

Only English and Dutch exist.

### 3.4 FollowPhone (CAP-004), native feature "settings takeover"

#### Objective

With the choice "same as the phone" the app takes over the dark mode and the language of the phone.

#### Capability Trigger

The app starts, or the phone changes its dark mode or language while the choice is SYSTEM.

#### Actors

Phone, User.

#### Authorization

Not applicable.

#### Preconditions

- The appearance or language is set to "same as the phone".

#### Functional Flow

1. The app reads the dark mode or the language of the phone.
2. The app uses it.

#### Alternative Flows

```text
AF-SET-004 — Phone language is neither English nor Dutch
The app uses English.
```

#### Business Rules

```text
BR-SET-004, BR-SET-006 (see above).
```

#### Postconditions

The app looks and speaks like the phone.

#### Limits

Whether the app follows a change of the phone while it is open is not known (OQ-001).

### 3.5 SwitchDailyReminder (CAP-005), native feature "notifications"

#### Objective

The user gets a reminder every day at 18:00 and can switch it off.

#### Capability Trigger

The user switches the reminder on or off.

#### Actors

User, Phone.

#### Authorization

USER: yes, when logged in and when the phone has granted the permission.

#### Preconditions

- The app runs on the phone (not on the web).

#### Functional Flow

1. The user switches the reminder on.
2. The phone asks for permission to show notifications, if it was not given before.
3. After the permission, the reminder is planned every day at 18:00 in the chosen language.
4. The switch stays on. When the user switches it off, only the reminder is cancelled (BR-SET-010).

#### Alternative Flows

```text
AF-SET-005 — Permission denied
The reminder stays off. The user sees a message and a button to open the settings of the phone (CAP-007).

AF-SET-006 — Web version
The user sees an explanation that notifications only work in the phone app. There are no controls.
```

#### Business Rules

```text
BR-SET-008
The reminder appears every day at 18:00.

BR-SET-009
The reminder can only be switched on when the permission is granted (INV-SET-003).

BR-SET-010
Switching the reminder on or off plans or cancels only the reminder and leaves other planned notifications alone (DEC-005).
```

#### Postconditions

- On: one reminder is planned. Off: none is planned.

#### Limits

One reminder, at a fixed time.

### 3.6 SendTestNotification (CAP-006)

#### Objective

The user can see right away what a notification looks like.

#### Capability Trigger

The user chooses "Send test notification".

#### Actors

User, Phone.

#### Authorization

USER: yes, when the permission is granted.

#### Preconditions

- The app runs on the phone.

#### Functional Flow

1. The user chooses the button.
2. The phone asks for permission if needed.
3. The user sees that a test was sent.
4. After about 5 seconds the notification appears.

#### Alternative Flows

```text
AF-SET-007 — Permission denied
The user sees the message of CAP-007. No notification is sent.
```

#### Business Rules

```text
BR-SET-011
The test notification appears after 5 seconds and does not change the reminder.
```

#### Postconditions

One notification has been shown.

#### Limits

None.

### 3.7 HandleDeniedPermission (CAP-007)

#### Objective

The user always knows why notifications do not work and how to fix it.

#### Capability Trigger

The permission is denied when asking, or found to be withdrawn when the Settings screen opens (DEC-002).

#### Actors

User, Phone.

#### Authorization

USER: yes.

#### Preconditions

- The app runs on the phone.

#### Functional Flow

1. The system finds that the permission is missing.
2. If the reminder was on, it is switched off and cancelled.
3. The user sees a message that notifications are blocked and a button to open the settings of the phone.

#### Alternative Flows

None.

#### Business Rules

```text
BR-SET-012
Whenever the Settings screen opens, the app checks the permission. If it is missing and the reminder is on, the reminder is switched off and the message is shown (DEC-002).
```

#### Postconditions

The switch matches the real permission.

#### Limits

None.

### 3.8 ResetSettings (CAP-008)

#### Objective

The user goes back to the defaults.

#### Capability Trigger

The user chooses "Reset settings".

#### Actors

User.

#### Authorization

USER: yes.

#### Preconditions

None.

#### Functional Flow

1. The user chooses the button.
2. Appearance and language go back to "same as the phone".
3. The reminder is switched off and cancelled.
4. Messages about notifications disappear.

#### Alternative Flows

None.

#### Business Rules

```text
BR-SET-013
Reset restores the defaults of the settings and does not change the name.
```

#### Postconditions

The settings are the defaults.

#### Limits

None.

---

## 4. Validation & Error Behaviour

### 4.1 Validation Principles

- The name is checked before it is saved. The field shows the message.
- A refused or failed action changes nothing.
- All messages appear in the chosen language.

### 4.2 Error Categories

| Error Category | Meaning |
| --- | --- |
| VALIDATION_ERROR | The name is empty or too long (BR-SET-001, BR-SET-002) |
| AUTHORIZATION_ERROR | The permission for notifications is denied (AF-SET-005, AF-SET-007) |
| TECHNICAL_FAILURE | Saving the name failed, for example without a connection (AF-SET-003) |

### 4.3 Partial Failure Behaviour

Each action is all-or-nothing. Choosing appearance or language cannot fail.

---

## 5. Security & Data Protection

### 5.1 Authentication Requirements

Settings can only be opened by a logged in user.

### 5.2 Authorization Model

One role, `USER`.

### 5.3 Sensitive Data

| Data | Why it is sensitive | Restriction |
| --- | --- | --- |
| Email address | Personal data | Shown only to its owner |
| Name | Personal data | Shown only to its owner |

### 5.4 Audit Requirements

None specified.

### 5.5 Data Retention & Deletion

Reset removes the settings choices and the reminder. The name stays.

---

## 6. Integrations & External Dependencies

### 6.1 Notifications of the phone (INT-SET-001)

### Purpose

Show the reminder and the test notification.

#### Direction

Outbound (the app asks the phone to show a notification).

#### Integration Trigger

Switching the reminder on, sending a test, changing the language with the reminder on.

#### Information Exchanged

The title and the text of the notification, the time, and the request for permission.

#### Expected Behaviour

The phone shows the notification at the right time.

#### Failure Behaviour

Without permission the user sees the message of CAP-007.

#### Timing Expectations

Reminder at 18:00 every day. Test after 5 seconds. Whether the reminder survives a restart of the phone is not known (OQ-002).

### 6.2 Dark mode and language of the phone (INT-SET-002)

### Purpose

Let the app follow the phone.

#### Direction

Inbound.

#### Integration Trigger

App start and, if supported, a change on the phone (OQ-001).

#### Information Exchanged

Light or dark, and the language of the phone.

#### Expected Behaviour

See CAP-004.

#### Failure Behaviour

If the language is unknown the app uses English.

#### Timing Expectations

None specified.

### 6.3 Supabase Auth (INT-SET-003)

### Purpose

Save the name in the account.

#### Direction

Outbound.

#### Integration Trigger

Saving the name.

#### Information Exchanged

The name.

#### Expected Behaviour

The name is saved.

#### Failure Behaviour

AF-SET-003.

#### Timing Expectations

None specified.

---

## 7. Business Events

| Event | Triggering Business Fact | Relevant Information | Potential Consumers |
| --- | --- | --- | --- |
| `NameChanged` | The user saved a new name | name | Screens that show the name |
| `AppearanceChanged` | The user chose an appearance | appearance | All screens (colours) |
| `LanguageChanged` | The user chose a language | language | All screens, the reminder (BR-SET-007) |
| `ReminderEnabled` | The reminder was switched on | — | The phone (planning) |
| `ReminderDisabled` | The reminder was switched off or found blocked | — | The phone (cancelling) |
| `TestNotificationSent` | A test notification was requested | — | The phone |
| `SettingsReset` | The settings went back to the defaults | — | All screens, the reminder |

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
No secret key is used in the app or the repository (see login-and-account).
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
Every option, switch and button on the Settings screen has a label a screen reader reads, and messages that appear are announced.

NFR-ACC-002
Text and error colours keep enough contrast in light and dark mode.
```

### 8.9 Additional Quality Requirements

```text
NFR-LOC-001
All texts, including the title and the text of the notification, exist in English and in Dutch.

NFR-USE-001
Appearance and language change at once, without restarting the app.

NFR-USE-002
The Settings screen is built from the base components and follows the same look as the other screens.

NFR-PLT-001
The notification controls only exist in the phone app. The web version shows an explanation.
```

---

## 9. Open Questions & Decisions

| ID | Question / Decision | Status | Decision / Answer | Owner |
| --- | --- | --- | --- | --- |
| DEC-001 | What happens to the reminder text when the language changes? | RESOLVED | When the reminder is on and the language changes, it is planned again in the new language. To build (small). | Developer |
| DEC-002 | What if the permission is withdrawn in the phone settings later? | RESOLVED | Whenever the Settings screen opens the permission is checked. If missing, the reminder is switched off and the "blocked" message is shown. To build (small). | Developer |
| DEC-003 | Rules for the name? | RESOLVED | Not empty and at most 50 characters, on the register screen and in Settings. To build (small). | Developer |
| DEC-004 | Are settings kept per device or per user? | RESOLVED | Per device. The name belongs to the account. | Developer |
| DEC-005 | Which notifications are cancelled when the reminder is switched on or off? | RESOLVED | Only the reminder, which gets a fixed identifier. Other notifications stay. To build (small). | Developer |
| DEC-006 | The reminder did not appear after a phone restart (Xiaomi). What does the app do about it? | RESOLVED | The app plans the reminder again each time it starts while the reminder is on, without asking for permission. Added after the first phone test (27 Dec 2026). To build (small). | Developer |
| OQ-001 | Does the app follow a change of the dark mode or language of the phone while it is open, when the choice is "same as the phone"? | OPEN | Not known. Test cases TC-21 and TC-24 are to be tried on the phone. | Developer |
| OQ-002 | Does the daily reminder keep appearing after the phone has been restarted? | OPEN | Not known. To be tried on the phone. | Developer |

---

## 10. Traceability

| Analysis ID | Source Requirement | Related Architecture | Related Epic / Story | Related Test |
| --- | --- | --- | --- | --- |
| CAP-001, BR-SET-001 to 003, AF-SET-001 to 003, DEC-003 | requirements.md 1 | architecture.md section 5, 3 | — | TESTPLAN.md section 4 (TC-16 to TC-18) |
| CAP-002, BR-SET-004, BR-SET-005 | requirements.md 2 | ADR005 | — | TESTPLAN.md section 5 |
| CAP-003, BR-SET-006, BR-SET-007, DEC-001 | requirements.md 3 | ADR005 | — | TESTPLAN.md section 5 |
| CAP-004, AF-SET-004, INT-SET-002, OQ-001 | requirements.md 4 | architecture.md section 4 | — | TESTPLAN.md section 5 |
| CAP-005, BR-SET-008 to 010, AF-SET-005, AF-SET-006, DEC-005, OQ-002 | requirements.md 5, 8 | architecture.md section 4 | — | TESTPLAN.md section 6 |
| CAP-006, BR-SET-011, AF-SET-007 | requirements.md 6 | architecture.md section 4 | — | TESTPLAN.md section 6 |
| CAP-007, BR-SET-012, DEC-002 | requirements.md 7 | architecture.md risk R-005 | — | TESTPLAN.md section 6 |
| CAP-008, BR-SET-013 | requirements.md 9 | ADR005 | — | TESTPLAN.md section 5 |
| NFR-ACC-001, NFR-ACC-002, NFR-LOC-001, NFR-USE-001, NFR-USE-002, NFR-PLT-001 | requirements.md 3, 8, 10 | architecture.md section 3 | — | TESTPLAN.md section 7 |
