import { useMemo } from 'react';
import { StyleSheet, View } from 'react-native';
import { Row } from './primitives/Row';
import { Stack } from './primitives/Stack';
import { Text } from './primitives/Text';
import { Game } from '../types/game';
import { useColors } from '../hooks/useColors';
import { useTranslation } from '../hooks/useTranslation';
import { getDescription } from '../utils/gameText';
import type { Colors } from '../theme';

interface GameDetailsSectionProps {
  game: Game;
}

/** The full description and the tiles for playing time, platforms and age rating. Used on Discover (scroll down) and on the detail screen (Story_030). */
export function GameDetailsSection({ game }: GameDetailsSectionProps) {
  const colors = useColors();
  const { t, language } = useTranslation();
  const styles = useMemo(() => createStyles(colors), [colors]);

  const tiles = [
    { label: t('details.playtime'), value: t('game.hours', { hours: game.playtimeHours }) },
    { label: t('details.platforms'), value: game.platforms.join(', ') },
    { label: t('details.age'), value: t('game.pegi', { pegi: game.pegi }) },
  ];

  return (
    <Stack gap="md">
      <Text size="lg" weight="bold" isHeading>
        {t('details.description')}
      </Text>
      <Text size="lg">{getDescription(game, language)}</Text>
      <Row gap="sm" wrap align="stretch">
        {tiles.map((tile) => (
          <View key={tile.label} style={styles.tile}>
            <Text size="sm" weight="bold" color={colors.muted}>
              {tile.label}
            </Text>
            <Text weight="bold">{tile.value}</Text>
          </View>
        ))}
      </Row>
    </Stack>
  );
}

function createStyles(colors: Colors) {
  return StyleSheet.create({
    tile: {
      flexGrow: 1,
      minWidth: 100,
      gap: 4,
      padding: 12,
      borderRadius: 16,
      borderWidth: 1,
      borderColor: colors.line,
      backgroundColor: colors.surface,
    },
  });
}
