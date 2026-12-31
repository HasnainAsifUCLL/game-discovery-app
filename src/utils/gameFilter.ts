import type { Game } from '../types/game';

export const PEGI_LEVELS: number[] = [3, 7, 12, 16, 18];
export const DEFAULT_MAX_PEGI = 18;
export const CHILD_MAX_PEGI = 7;

export interface FilteredGames {
  available: Game[];
  hiddenByPegi: number;
}

/**
 * Gives the games for Discover: not liked yet, not above the age limit and, when a genre is chosen, of that genre.
 * Also counts the games that are only hidden by the age limit, so the screen can explain an empty list (Story_043, Story_044, Story_045).
 */
export function filterGames(games: Game[], likedIds: string[], maxPegi: number, genre: string): FilteredGames {
  const notLiked = games.filter((game) => !likedIds.includes(game.id));
  const allowed = notLiked.filter((game) => game.pegi <= maxPegi);
  const available = genre === '' ? allowed : allowed.filter((game) => game.genres.includes(genre));
  return { available, hiddenByPegi: notLiked.length - allowed.length };
}

/** Gives the genres of the games that are within the age limit, in alphabetical order, for the genre buttons on Discover (Story_044). */
export function getGenresWithin(games: Game[], maxPegi: number): string[] {
  const genres = new Set<string>();
  games.filter((game) => game.pegi <= maxPegi).forEach((game) => game.genres.forEach((genre) => genres.add(genre)));
  return Array.from(genres).sort((a, b) => a.localeCompare(b));
}
