# Code review: login-and-account

> Written by the code-reviewer agent. Inputs: `development-summary.md`, `stories.md`, the changed source and test files (commit `405c3dd`), and the Cypress result reported by the developer (login.cy.ts: 12 of 12 passed; the other specs 29 of 30 before the TC-36 fix).

## Recommendation

**Pass with notes.** There are no blocking findings. The non-blocking notes can be handled when convenient. Testing can start.

## What was reviewed

`src/utils/validation.ts`, `src/state/useSessionMarkerStore.ts`, `src/state/useAuthStore.ts`, `src/services/authService.ts`, `src/services/authStorage.native.ts`, `app/login.tsx`, `app/register.tsx`, `app/_layout.tsx`, `app/(app)/_layout.tsx`, `app/(app)/settings.tsx` (logout part), `src/components/primitives/Text.tsx`, `src/components/primitives/InputField.tsx`, `src/i18n/translations.ts`, `cypress/e2e/login.cy.ts` and `TESTPLAN.md`.

## Acceptance criteria coverage

| Story | Covered by | Remark |
| --- | --- | --- |
| Story_001 | Code, TC-05, TC-06, TC-37 | Empty name, email already in use and no connection have no test yet (test agent). |
| Story_002 | Code, TC-02, TC-03, TC-04, TC-36 | No connection has no test yet. |
| Story_003 | Code, TC-39, TC-40, TC-08 (manual) | TC-08 and the real expired-session case still to be tried on the phone (OQ-001). |
| Story_004 | Code, TC-07 | The liked games being cleared has no test yet. |
| Story_005 | Code, TC-01 | Opening My Games and Settings by address has no test yet. |
| Story_006 | Code, TC-36, TC-37 | Both screens use the same function. A space cannot be typed in the web field, so that case is manual. |
| Story_007 | Code, TC-38 | Works with a 500 answer. Not tried on the phone. |
| Story_008 | Code | Labels, loading label and colour are in place. The check with TalkBack is not done. |
| Story_009 | README, TC-04 | Fine. |

## Blocking findings

None.

## Non-blocking findings

| ID | Finding | Advice |
| --- | --- | --- |
| CR-001 | `accessibilityLiveRegion` only works on Android and the web. On iOS nothing is announced. A message that appears (is mounted) together with the live region is not always announced by TalkBack. | Check with TalkBack (Story_008). iOS is not a target of this assignment, so note it as a known limit. |
| CR-002 | `useSessionMarkerStore` stores its value through `settingsStorage`, a storage meant for the settings. It works (the storage is synchronous), but the name does not fit. | Accept for now. If the storage is ever renamed, rename it for both stores. |
| CR-003 | The expired-session message stays on the login screen after a failed login attempt. It disappears only after a successful login. | Fine for this assignment. Could be cleared on the next attempt. |
| CR-004 | The getItem and setItem functions in `authStorage.native.ts` contain logic but have no comment with a story id, which the develop agent requires for each method with logic. The same goes for `updateName` in the auth service and the store (they belong to work item `settings-and-notifications`). | Add comments when those parts are handled. |
| CR-005 | The placeholder `you@example.com` on the login and register screens is a fixed text and not in `translations.ts`. | Acceptable for an example address. Move it only if all texts must be translated strictly. |
| CR-006 | `isValidEmail` accepts a domain such as `b.c` with a one letter ending. | Fine. Supabase does the final check. |
| CR-007 | TC-38 depends on the address `/auth/v1/logout` and TC-39 on the key and the shape of the stored marker (`game-discovery-session-marker`, version 0). If one of them changes, the tests fail without a real bug. | Keep in mind. The reason is written in the test plan. |
| CR-008 | `handleLogout` has no protection against pressing the button twice while logging out. | Not needed now. A second press repeats the same safe action. |
| CR-009 | `app/(app)/settings.tsx` is long (254 lines) and holds profile, appearance, language, reminders and logout. | Known from earlier reviews. Handle in work item `settings-and-notifications` if time allows. |
| CR-010 | The libraries force `null` in `authStorage.native.ts` and in `authService.ts` (Supabase and SecureStore return `null`). This goes against the starter rule. | Accepted (risk R-001 in the architecture). Keep it limited to these places. |

## Positive points

- The email check is one small, documented function used by both screens, so the rule cannot differ between them.
- A failed logout is handled without changing the logout flow: the service throws, the store stays unchanged and the screen shows a message.
- The new texts exist in English and Dutch and the new tests use the existing helpers.
- The `Text` component got an optional property without a default, so no existing screen changed.
- The comments carry the story id and describe why, not only what.

## Next action

Test agent: fill the gaps in the table above (empty name, email already in use, no connection, liked games cleared, direct address while logged out), run all tests, and write the manual steps for the phone (TC-08, expired session, failing logout, address with a space, TalkBack, OQ-001).
