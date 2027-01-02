import { filterGames, getGenresWithin, pegiForAge } from '../../../src/utils/gameFilter';
import type { Game } from '../../../src/types/game';

function makeGame(id: string, pegi: number, genres: string[]): Game {
  return { id, title: `Game ${id}`, genres, platforms: ['PC'], pegi, description: 'Test', playtimeHours: 1 };
}

const games: Game[] = [
  makeGame('1', 3, ['Racing', 'Party']),
  makeGame('2', 12, ['Action', 'Platformer']),
  makeGame('3', 18, ['Shooter', 'Action']),
];

describe('Unit: game filter', () => {
  it('TC-67: shows all games that are not liked when nothing is filtered', () => {
    const result = filterGames(games, ['2'], 18, '');
    expect(result.available.map((game) => game.id)).to.deep.eq(['1', '3']);
    expect(result.hiddenByPegi).to.eq(0);
  });

  it('TC-67: hides the games above the age limit and counts them', () => {
    const result = filterGames(games, [], 12, '');
    expect(result.available.map((game) => game.id)).to.deep.eq(['1', '2']);
    expect(result.hiddenByPegi).to.eq(1);
  });

  it('TC-67: keeps only the games of the chosen genre', () => {
    expect(filterGames(games, [], 18, 'Action').available.map((game) => game.id)).to.deep.eq(['2', '3']);
    expect(filterGames(games, [], 12, 'Action').available.map((game) => game.id)).to.deep.eq(['2']);
    expect(filterGames(games, [], 18, 'Cozy').available).to.have.length(0);
  });

  it('TC-67: gives the genres within the age limit in alphabetical order', () => {
    expect(getGenresWithin(games, 3)).to.deep.eq(['Party', 'Racing']);
    expect(getGenresWithin(games, 18)).to.deep.eq(['Action', 'Party', 'Platformer', 'Racing', 'Shooter']);
  });

  it('TC-87: gives the PEGI that suits the age of a child', () => {
    expect(pegiForAge(3)).to.eq(3);
    expect(pegiForAge(6)).to.eq(3);
    expect(pegiForAge(7)).to.eq(7);
    expect(pegiForAge(10)).to.eq(7);
    expect(pegiForAge(12)).to.eq(12);
    expect(pegiForAge(15)).to.eq(12);
    expect(pegiForAge(16)).to.eq(16);
    expect(pegiForAge(17)).to.eq(16);
  });
});
