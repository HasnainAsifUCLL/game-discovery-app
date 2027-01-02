import { useMemo, useState } from 'react';
import { Asset } from 'expo-asset';
import { Image, StyleSheet, View } from 'react-native';
import type { ImageSourcePropType } from 'react-native';
import { Text } from './primitives/Text';
import { getLocalGameImage } from '../assets/gameImages';
import { useColors } from '../hooks/useColors';
import type { Colors } from '../theme';

const DEFAULT_RATIO = 16 / 9;
const MIN_RATIO = 0.9;
const MAX_RATIO = 2.1;
const DEFAULT_MAX_HEIGHT = 260;

interface GameImageProps {
  title: string;
  imageUrl?: string;
  maxHeight?: number;
}

/**
 * Shows the image of a game in its own shape, kept between a tall and a wide limit (at most 260 high, so on a wide screen the buttons stay in view) (Story_037).
 * The whole image is shown, nothing is cut off. When the image is very tall, it is centred and the sides stay in the plain background colour, also on Android where the box gets narrower than the card (Story_039).
 * Uses the image stored in the app first, then the link from the database (a link gets a wide shape). Without both, or when the link cannot be loaded, it shows a block with the first letter of the title.
 */
export function GameImage({ title, imageUrl, maxHeight = DEFAULT_MAX_HEIGHT }: GameImageProps) {
  const colors = useColors();
  const styles = useMemo(() => createStyles(colors), [colors]);
  const [failedUrl, setFailedUrl] = useState<string | undefined>(undefined);

  const localSource = getLocalGameImage(title);
  const hasLink = imageUrl !== undefined && imageUrl !== '' && imageUrl !== failedUrl;
  const source: ImageSourcePropType | undefined = localSource ?? (hasLink ? { uri: imageUrl } : undefined);
  const ratio = localSource !== undefined ? getRatio(localSource) : DEFAULT_RATIO;

  return (
    <View
      style={styles.band}
      accessible={false}
      importantForAccessibility="no-hide-descendants"
      accessibilityElementsHidden
    >
      <View style={[styles.box, { aspectRatio: ratio, maxHeight }]}>
        {source !== undefined ? (
          <Image
            source={source}
            style={styles.image}
            resizeMode="contain"
            onError={() => setFailedUrl(imageUrl)}
          />
        ) : (
          <Text size="xl" weight="bold" color={colors.purple}>
            {title.charAt(0)}
          </Text>
        )}
      </View>
    </View>
  );
}

/** The shape of an image stored in the app, kept between a tall and a wide limit. */
function getRatio(module: number): number {
  const { width, height } = Asset.fromModule(module);
  if (width === null || height === null || width <= 0 || height <= 0) {
    return DEFAULT_RATIO;
  }
  return Math.min(MAX_RATIO, Math.max(MIN_RATIO, width / height));
}

function createStyles(colors: Colors) {
  return StyleSheet.create({
    band: {
      width: '100%',
      alignItems: 'center',
      backgroundColor: colors.cream,
    },
    box: {
      width: '100%',
      overflow: 'hidden',
      backgroundColor: colors.cream,
      alignItems: 'center',
      justifyContent: 'center',
    },
    image: { width: '100%', height: '100%' },
  });
}
