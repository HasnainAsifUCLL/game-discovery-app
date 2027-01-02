import { getInitials, getProfileStats } from '../../../src/utils/profileStats';
import type { Game } from '../../../src/types/game';

function makeGame(id: string, pegi: number, genres: string[]): Game {
  return { id, title: `Game ${id}`, genres, platforms: ['PC'], pegi, description: 'Test', playtimeHours: 1 };
}

describe('Unit: profile statistics', () => {
  it('TC-81: gives no favourite genre and no age rating without likes', () => {
    const stats = getProfileStats([]);
    expect(stats.likedCount).to.eq(0);
    expect(stats.favouriteGenre).to.eq(undefined);
    expect(stats.highestPegi).to.eq(undefined);
  });

  it('TC-81: counts the games, finds the genre that comes up most and the highest age rating', () => {
    const stats = getProfileStats([
      makeGame('1', 3, ['Racing', 'Party']),
      makeGame('2', 16, ['Action', 'Racing']),
      makeGame('3', 12, ['Racing']),
    ]);
    expect(stats.likedCount).to.eq(3);
    expect(stats.favouriteGenre).to.eq('Racing');
    expect(stats.highestPegi).to.eq(16);
  });

  it('TC-81: with a tie the genre that comes first in the alphabet wins', () => {
    const stats = getProfileStats([makeGame('1', 7, ['Puzzle']), makeGame('2', 7, ['Cozy'])]);
    expect(stats.favouriteGenre).to.eq('Cozy');
  });

  it('TC-81: gives the initials of a name', () => {
    expect(getInitials('Cypress Tester')).to.eq('CT');
    expect(getInitials('  anna  maria  de jong ')).to.eq('AM');
    expect(getInitials('Hasnain')).to.eq('H');
    expect(getInitials('   ')).to.eq('?');
  });
});
