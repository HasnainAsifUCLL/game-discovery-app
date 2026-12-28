import { rankGames } from '../../../src/utils/recommendations';
import type { Game } from '../../../src/types/game';

function makeGame(id: string, title: string, genres: string[]): Game {
  return { id, title, genres, platforms: ['PC'], pegi: 12, description: 'Test', playtimeHours: 1 };
}

const eldenRing = makeGame('1', 'Elden Ring', ['RPG', 'Open world']);
const cozy = makeGame('2', 'Stardew Valley', ['Cozy', 'Simulation']);
const racing = makeGame('3', 'Mario Kart', ['Racing']);
const witcher = makeGame('4', 'The Witcher 3', ['RPG', 'Open world']);

describe('Unit: recommendations', () => {
  it('TC-77: keeps the order and gives no reason without likes', () => {
    const result = rankGames([cozy, racing, witcher], []);
    expect(result.map((item) => item.game.id)).to.deep.eq(['2', '3', '4']);
    expect(result.every((item) => item.likedTitle === undefined)).to.eq(true);
  });

  it('TC-77: puts the games that share a genre with a liked game first and names that game', () => {
    const result = rankGames([cozy, racing, witcher], [eldenRing]);
    expect(result.map((item) => item.game.id)).to.deep.eq(['4', '2', '3']);
    expect(result[0].likedTitle).to.eq('Elden Ring');
    expect(result[1].likedTitle).to.eq(undefined);
  });

  it('TC-77: a genre of several liked games counts more', () => {
    const skyrim = makeGame('5', 'Skyrim', ['RPG']);
    const openWorldOnly = makeGame('6', 'Open one', ['Open world']);
    const rpgOnly = makeGame('7', 'RPG one', ['RPG']);
    const result = rankGames([openWorldOnly, rpgOnly], [eldenRing, skyrim]);
    expect(result[0].game.id).to.eq('7');
  });

  it('TC-77: the reason is the newest liked game with a shared genre', () => {
    const skyrim = makeGame('5', 'Skyrim', ['RPG']);
    const result = rankGames([witcher], [skyrim, eldenRing]);
    expect(result[0].likedTitle).to.eq('Skyrim');
  });
});
