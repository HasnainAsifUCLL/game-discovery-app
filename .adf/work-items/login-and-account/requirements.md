# Requirements: login-and-account

**Work item id:** `login-and-account`
**Source:** manual intake (no Jira connection). Written by the developer and approved in chat.

## Requirements

1. The user can register with an email address and a password.
2. The user can log in with an email address and a password.
3. When something goes wrong (wrong password, invalid email address, no connection), the user sees a clear message in the chosen language (English or Dutch).
4. After restarting the app the user stays logged in. The session is stored securely on the phone.
5. The user can log out. Afterwards the login screen is shown again.
6. All screens except login and register are only visible when the user is logged in. Otherwise the user is sent to the login screen.
7. A test account exists and is described in the README (email address, password and how to log in), so that the lecturer can log in.
8. The screens are usable with a screen reader (labels, announced messages) and the error colour has enough contrast.

## Explicitly not included (to be raised by the analysis agent as open questions)

- Forgot password.
- A stricter check of the email address.
