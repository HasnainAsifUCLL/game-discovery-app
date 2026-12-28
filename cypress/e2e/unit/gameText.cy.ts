import { getDescription, translateGenre } from '../../../src/utils/gameText';
import type { Game } from '../../../src/types/game';

const game: Game = { id: '1', title: 'Test', genres: ['Action'], platforms: ['PC'], pegi: 12, description: 'English text', playtimeHours: 1 };

describe('Unit: game text', () => {
  it('TC-79: translates a genre into Dutch and keeps an unknown genre', () => {
    expect(translateGenre('Action', 'nl')).to.eq('Actie');
    expect(translateGenre('Open world', 'nl')).to.eq('Open wereld');
    expect(translateGenre('Action', 'en')).to.eq('Action');
    expect(translateGenre('Brand new genre', 'nl')).to.eq('Brand new genre');
  });

  it('TC-79: gives the Dutch description in Dutch and the English one otherwise', () => {
    const withDutch: Game = { ...game, descriptionNl: 'Nederlandse tekst' };
    expect(getDescription(withDutch, 'nl')).to.eq('Nederlandse tekst');
    expect(getDescription(withDutch, 'en')).to.eq('English text');
    expect(getDescription(game, 'nl')).to.eq('English text');
    expect(getDescription({ ...game, descriptionNl: '' }, 'nl')).to.eq('English text');
  });
});
