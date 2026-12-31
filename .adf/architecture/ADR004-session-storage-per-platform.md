# ADR004: Session storage per platform

**Status:** Accepted (recorded after the first implementation)

## Context
The user must stay logged in after a restart (CAP-003). The session gives access without a password, so it must be stored safely on the phone (NFR-SEC-001). The secure storage of the phone limits the size of one value.

## Decision
- Phone: store the session in expo-secure-store, split in chunks of 1800 characters plus a counter (`src/services/authStorage.native.ts`).
- Web: use the default browser storage of Supabase (`src/services/authStorage.ts` gives no custom storage).
- Supabase is set to keep the session and to refresh it automatically.

## Alternatives (not chosen)
- Plain unencrypted phone storage: the session would be readable by other apps on a rooted phone.

## Consequences
- The session is safe on the phone.
- Two code paths that must both be tested (phone and web).
- The behaviour on a start without connection is not known yet (analysis OQ-001).
