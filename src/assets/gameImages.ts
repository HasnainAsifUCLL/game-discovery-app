// Images of the games in the project folder `images`. The key is the title in lower case without spaces or signs (Story_037).
const LOCAL_IMAGES: Record<string, number> = {
  eldenring: require('../../images/eldenring.jpg'),
  hades: require('../../images/hades.jpg'),
  stardewvalley: require('../../images/stardewvalley.jpg'),
  mariokart8deluxe: require('../../images/mariokart8deluxe.jpg'),
  animalcrossingnewhorizons: require('../../images/animalcrossingnewhorizons.jpg'),
  rocketleague: require('../../images/rocketleague.jpg'),
  overcooked2: require('../../images/overcooked2.jpg'),
  minecraft: require('../../images/minecraft.jpg'),
  celeste: require('../../images/celeste.jpg'),
  hollowknight: require('../../images/hollowknight.jpg'),
  zeldabreathofthewild: require('../../images/zeldabreathofthewild.jpg'),
  portal2: require('../../images/portal2.jpg'),
  hogwartslegacy: require('../../images/hogwartslegacy.jpg'),
  thewitcher3: require('../../images/thewitcher3.jpg'),
  doometernal: require('../../images/doometernal.jpg'),
};

/** Gives the image that is stored in the app for a game, or undefined when there is none (Story_037). */
export function getLocalGameImage(title: string): number | undefined {
  return LOCAL_IMAGES[title.toLowerCase().replace(/[^a-z0-9]/g, '')];
}
