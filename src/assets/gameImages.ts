import type { ImageSourcePropType } from 'react-native';

// Images of the games in the project folder `images`, by the id the game has in the database (Story_046).
const LOCAL_IMAGES: Record<string, ImageSourcePropType> = {
  '1': require('../../images/eldenring.jpg'),
  '2': require('../../images/hades.jpg'),
  '3': require('../../images/stardewvalley.jpg'),
};

/** Gives the image that is stored in the app for a game, or undefined when there is none (Story_046). */
export function getLocalGameImage(id: string): ImageSourcePropType | undefined {
  return LOCAL_IMAGES[id];
}
