import { useMemo } from 'react';
import { StyleSheet, View } from 'react-native';
import { Badge } from './primitives/Badge';
import { Row } from './primitives/Row';
import { Text } from './primitives/Text';
import { GameImage } from './GameImage';
import type { Colors } from '../theme';
import { useColors } from '../hooks/useColors';
import { useTranslation } from '../hooks/useTranslation';
import { translateGenre } from '../utils/gameText';

interface GameHeroProps {
  title: string;
  genres: string[];
  imageUrl?: string;
  isHeading?: boolean;
  imageMaxHeight?: number;
  reason?: string;
}

/** The image of a game, running to the edges of the card, with the genres and the title under it, and when given the reason why it is recommended (Story_039, Story_046). */
export function GameHero({ title, genres, imageUrl, isHeading = false, imageMaxHeight, reason }: GameHeroProps) {
  const colors = useColors();
  const { language } = useTranslation();
  const styles = useMemo(() => createStyles(colors), [colors]);
  return (
    <View>
      <GameImage title={title} imageUrl={imageUrl} maxHeight={imageMaxHeight} />
      <View style={styles.info}>
        {reason !== undefined && (
          <Text size="sm" weight="bold" color={colors.purple}>
            {reason}
          </Text>
        )}
        <Row gap="sm" wrap>
          {genres.map((genre) => (
            <Badge key={genre} label={translateGenre(genre, language)} />
          ))}
        </Row>
        <Text size="xl" weight="bold" isHeading={isHeading}>
          {title}
        </Text>
      </View>
    </View>
  );
}

function createStyles(colors: Colors) {
  return StyleSheet.create({
    info: {
      gap: 8,
      paddingHorizontal: 16,
      paddingTop: 16,
      backgroundColor: colors.surface,
    },
  });
}
