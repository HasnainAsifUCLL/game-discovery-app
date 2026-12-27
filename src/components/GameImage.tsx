import { useMemo, useState } from 'react';
import { Image, StyleSheet, View } from 'react-native';
import type { ImageSourcePropType } from 'react-native';
import { Text } from './primitives/Text';
import { getLocalGameImage } from '../assets/gameImages';
import { useColors } from '../hooks/useColors';
import type { Colors } from '../theme';

interface GameImageProps {
  gameId: string;
  title: string;
  imageUrl?: string;
}

/**
 * Shows the image of a game in a fixed wide shape (at most 180 high, so on a wide screen the buttons stay in view), so every game looks the same (Story_046).
 * Uses the image stored in the app first, then the link from the database. Without both, or when the link cannot be loaded, it shows a block with the first letter of the title.
 */
export function GameImage({ gameId, title, imageUrl }: GameImageProps) {
  const colors = useColors();
  const styles = useMemo(() => createStyles(colors), [colors]);
  const [failedUrl, setFailedUrl] = useState<string | undefined>(undefined);

  const localSource = getLocalGameImage(gameId);
  const hasLink = imageUrl !== undefined && imageUrl !== '' && imageUrl !== failedUrl;
  const source: ImageSourcePropType | undefined = localSource ?? (hasLink ? { uri: imageUrl } : undefined);

  return (
    <View
      style={styles.box}
      accessible={false}
      importantForAccessibility="no-hide-descendants"
      accessibilityElementsHidden
    >
      {source !== undefined ? (
        <Image
          source={source}
          style={styles.image}
          resizeMode="cover"
          onError={() => setFailedUrl(imageUrl)}
        />
      ) : (
        <Text size="xl" weight="bold" color={colors.purple}>
          {title.charAt(0)}
        </Text>
      )}
    </View>
  );
}

function createStyles(colors: Colors) {
  return StyleSheet.create({
    box: {
      width: '100%',
      aspectRatio: 460 / 215,
      maxHeight: 180,
      borderRadius: 16,
      overflow: 'hidden',
      backgroundColor: colors.purpleSoft,
      alignItems: 'center',
      justifyContent: 'center',
    },
    image: { width: '100%', height: '100%' },
  });
}
