import type { Game } from '../types/game';

export interface Recommendation {
  game: Game;
  likedTitle?: string;
}

/**
 * Puts the games in the order that fits the user best, and says for each game which liked game it is like (Story_045, Story_046).
 * A game scores one point for each liked game that shares a genre with it, for each genre it has (so three liked RPGs make an RPG score three times).
 * The highest score comes first; games with the same score keep their order.
 * The reason is the newest liked game that shares a genre. No match gives no reason.
 */
export function rankGames(games: Game[], likedGames: Game[]): Recommendation[] {
  const scored = games.map((game, position) => {
    const score = game.genres.reduce(
      (total, genre) => total + likedGames.filter((liked) => liked.genres.includes(genre)).length,
      0,
    );
    const similar = likedGames.find((liked) => liked.genres.some((genre) => game.genres.includes(genre)));
    return { game, position, score, likedTitle: similar?.title };
  });

  return scored
    .sort((a, b) => b.score - a.score || a.position - b.position)
    .map(({ game, likedTitle }) => (likedTitle === undefined ? { game } : { game, likedTitle }));
}
