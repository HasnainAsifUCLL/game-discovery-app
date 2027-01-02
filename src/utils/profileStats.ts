import type { Game } from '../types/game';

export interface ProfileStats {
  likedCount: number;
  favouriteGenre: string | undefined;
  highestPegi: number | undefined;
}

/** Gives the initials of a name for the round picture on the profile: the first letters of the first two words, in capitals. An empty name gives a question mark (Story_054). */
export function getInitials(name: string): string {
  const letters = name
    .trim()
    .split(/\s+/)
    .filter((word) => word !== '')
    .slice(0, 2)
    .map((word) => word.charAt(0).toUpperCase())
    .join('');
  return letters === '' ? '?' : letters;
}

/** Gives the statistics for the profile in Settings: how many games were liked, the genre that comes up most often and the highest age rating. With a tie the genre that comes first in alphabetical order wins (Story_051). */
export function getProfileStats(likedGames: Game[]): ProfileStats {
  const counts = new Map<string, number>();
  for (const game of likedGames) {
    for (const genre of game.genres) {
      counts.set(genre, (counts.get(genre) ?? 0) + 1);
    }
  }
  let favouriteGenre: string | undefined;
  let best = 0;
  for (const genre of Array.from(counts.keys()).sort((a, b) => a.localeCompare(b))) {
    const count = counts.get(genre) ?? 0;
    if (count > best) {
      best = count;
      favouriteGenre = genre;
    }
  }
  const highestPegi = likedGames.length === 0 ? undefined : Math.max(...likedGames.map((game) => game.pegi));
  return { likedCount: likedGames.length, favouriteGenre, highestPegi };
}
