# ADR005: Settings persisted with zustand persist and platform specific files

**Status:** Accepted (recorded after the first implementation)

## Context
The settings (name, appearance, language, reminders) must still be there after a restart, on the phone and on the web.

## Decision
Persist the settings store with zustand `persist` under the key `game-discovery-settings`. On the phone the storage is the key-value store of expo-sqlite, on the web it is localStorage. The choice is made by file suffix: `settingsStorage.native.ts` and `settingsStorage.ts`. The same suffix rule is used for `authStorage` and `notificationService`.

## Alternatives (not chosen)
- One storage for both platforms: the phone and the browser have different storage options.

## Consequences
- Settings survive a restart.
- Every platform specific service needs a version for each platform.
- The settings screen shows its own state from the store and not from the storage.
