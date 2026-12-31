# ADR003: zustand for state

**Status:** Accepted (recorded after the first implementation)

## Context
Several screens share state: the logged in user, the liked games and the settings. The code starter of the course already uses zustand.

## Decision
Keep shared state in zustand stores in `src/state/`: `useAuthStore`, `useGameStore` and `useSettingsStore`. Screens use the stores and the stores call the services.

## Alternatives (not chosen)
- React context only: more code for the same result.
- A larger state library: more than this app needs.

## Consequences
- Small stores that are easy to read and test.
- Stores are the only place where services are called from the screens' point of view.
- A store can reset another one, for example logging out clears the liked games.
