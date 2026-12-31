# ADR002: Supabase for accounts and games

**Status:** Accepted (recorded after the first implementation)

## Context
The app needs accounts (register, log in, log out, stay logged in) and a list of games. The project has no budget and one developer.

## Decision
Use a hosted Supabase project. Supabase Auth keeps the accounts (email and password, email confirmation off). A table `games` holds the games. The app only uses the public project URL and the publishable key. All access goes through `src/services`.

## Alternatives (not chosen)
- Building an own server and database: more work than the assignment needs.
- A local only store: gives no accounts and no shared games list.

## Consequences
- No password is stored in the app.
- The app depends on a connection to log in or register; the user sees a "no connection" message otherwise.
- A secret or service-role key must never be used in the app or the repository.
- The games are filled by the developer. An external source may replace the table later.
