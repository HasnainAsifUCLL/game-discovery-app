import type { Language } from '../i18n/translations';
import type { Game } from '../types/game';

const dutchGenres: Record<string, string> = {
  Action: 'Actie',
  Cozy: 'Gezellig',
  'Open world': 'Open wereld',
  Party: 'Feest',
  Platformer: 'Platformspel',
  Puzzle: 'Puzzel',
  Racing: 'Race',
  RPG: 'RPG',
  Roguelike: 'Roguelike',
  Sandbox: 'Sandbox',
  Shooter: 'Shooter',
  Simulation: 'Simulatie',
  Soulslike: 'Soulslike',
  Sports: 'Sport',
};

/** Gives the name of a genre in the language in use. A genre without a translation keeps its English name (Story_047). */
export function translateGenre(genre: string, language: Language): string {
  return language === 'nl' ? (dutchGenres[genre] ?? genre) : genre;
}

/** Gives the description in the language in use. Without a Dutch description the English one is used (Story_048). */
export function getDescription(game: Game, language: Language): string {
  return language === 'nl' && game.descriptionNl !== undefined && game.descriptionNl !== '' ? game.descriptionNl : game.description;
}
