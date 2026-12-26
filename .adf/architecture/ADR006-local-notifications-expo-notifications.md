# ADR006: Local notifications with expo-notifications

**Status:** Accepted (recorded after the first implementation)

## Context
The assignment asks for at least one native feature. A daily reminder and a test notification show a native feature that works without a server. The app has one developer and no budget.

## Decision
Use local notifications with expo-notifications. The app plans the notifications on the phone itself: a daily trigger at 18:00 for the reminder and a trigger after 5 seconds for the test. The permission is asked at the moment the user switches the reminder on or sends a test. On Android a channel `daily-reminder` is used. The web version has a stub (`notificationService.ts`) and shows an explanation (ADR005 file suffix rule).

## Alternatives (not chosen)
- Push notifications sent from a server: needs a server, keys and tokens, and is more than the assignment needs.
- A reminder only inside the app: no native feature.

## Consequences
- Works without a connection.
- The text of a planned notification is fixed when it is planned, so the reminder is planned again when the language changes (settings analysis DEC-001).
- The user can withdraw the permission in the phone settings, so the app checks the permission when the Settings screen opens (DEC-002).
- Notifications are cancelled by identifier, so the reminder does not remove other notifications (DEC-005).
- Whether the reminder survives a restart of the phone is not known yet (TQ-003).
