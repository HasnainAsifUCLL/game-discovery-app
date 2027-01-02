import type { Game } from '../types/game';

export const PEGI_LEVELS: number[] = [3, 7, 12, 16, 18];
export const DEFAULT_MAX_PEGI = 18;
export const MIN_CHILD_AGE = 3;
export const MAX_CHILD_AGE = 17;
export const DEFAULT_CHILD_AGE = 10;

/** Gives the highest PEGI rating that suits a child of this age: PEGI 3 under 7, PEGI 7 from 7, PEGI 12 from 12 and PEGI 16 from 16 (Story_056). */
export function pegiForAge(age: number): number {
  if (age < 7) {
    return 3;
  }
  if (age < 12) {
    return 7;
  }
  if (age < 16) {
    return 12;
  }
  return 16;
}

export interface FilteredGames {
  available: Game[];
  hiddenByPegi: number;
}

/**
 * Gives the games for Discover: not liked yet, not above the age limit and, when a genre is chosen, of that genre.
 * Also counts the games that are only hidden by the age limit, so the screen can explain an empty list (Story_042, Story_043, Story_044).
 */
export function filterGames(games: Game[], likedIds: string[], maxPegi: number, genre: string): FilteredGames {
  const notLiked = games.filter((game) => !likedIds.includes(game.id));
  const allowed = notLiked.filter((game) => game.pegi <= maxPegi);
  const available = genre === '' ? allowed : allowed.filter((game) => game.genres.includes(genre));
  return { available, hiddenByPegi: notLiked.length - allowed.length };
}

/** Gives the genres of the games that are within the age limit, in alphabetical order, for the genre buttons on Discover (Story_043). */
export function getGenresWithin(games: Game[], maxPegi: number): string[] {
  const genres = new Set<string>();
  games.filter((game) => game.pegi <= maxPegi).forEach((game) => game.genres.forEach((genre) => genres.add(genre)));
  return Array.from(genres).sort((a, b) => a.localeCompare(b));
}
