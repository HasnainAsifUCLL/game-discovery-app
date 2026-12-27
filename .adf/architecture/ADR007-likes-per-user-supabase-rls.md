# ADR007: Likes kept per user in Supabase with row level security

**Status:** Accepted

## Context
The liked games were only kept in memory, so they were lost at every restart and at logout. The assignment asks for a working app with a login, so the likes must belong to the user. The app already uses Supabase for the accounts and the games (ADR002).

## Decision
Keep the likes in a Supabase table `liked_games` with the columns `user_id`, `game_id` (text) and `created_at`, primary key (`user_id`, `game_id`). Switch on row level security with three policies (select, insert, delete) that only allow rows where `user_id` equals the logged in user. The database fills `user_id` from the session. The app loads the likes after login, register and session restore, and the store changes its list only after the database has accepted the change.

## Alternatives (not chosen)
- Keep the likes on the phone per user, in the same storage as the settings: no extra database work, but the likes are lost on a new phone and a shared phone could mix users up.
- Show the like at once and save it in the background with retries: nicer to use, but much more complex and the app could say "saved" when it was not.

## Consequences
- Likes survive a restart, a new login and a change of phone.
- A user can never read the likes of another user, even when the app has a bug.
- A like, undo and remove need a connection.
- The table must be created once by hand (`supabase/liked_games.sql`).
- `game_id` is text without a foreign key, so a like of a game that was removed from the catalogue stays in the table but is not shown.
