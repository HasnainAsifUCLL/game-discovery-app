import { Stack as RouterStack } from 'expo-router';
import { Screen } from '../../src/components/primitives/Screen';
import { Stack } from '../../src/components/primitives/Stack';
import { Text } from '../../src/components/primitives/Text';
import { EmptyState } from '../../src/components/primitives/EmptyState';
import { StyledButton } from '../../src/components/StyledButton';
import { GameCard } from '../../src/components/GameCard';
import { useGameStore } from '../../src/state/useGameStore';
import { useColors } from '../../src/hooks/useColors';
import { useTranslation } from '../../src/hooks/useTranslation';

export default function MyGamesScreen() {
  const colors = useColors();
  const { t } = useTranslation();
  const games = useGameStore((state) => state.likedGames);
  const unlikeGame = useGameStore((state) => state.unlikeGame);

  return (
    <Screen padding="lg">
      <RouterStack.Screen options={{ title: t('tab.myGames') }} />
      <Stack gap="md">
        <Stack>
          <Text size="sm" weight="bold" color={colors.purple}>
            {t('myGames.eyebrow')}
          </Text>
          <Text size="xl" weight="bold">
            {t('myGames.title')}
          </Text>
        </Stack>

        {games.length === 0 ? (
          <EmptyState
            title={t('myGames.emptyTitle')}
            description={t('myGames.emptyDescription')}
          />
        ) : (
          games.map((game) => (
            <Stack key={game.id} gap="sm">
              <GameCard game={game} />
              <StyledButton
                label={t('myGames.remove')}
                variant="secondary"
                onPress={() => unlikeGame(game.id)}
                testID={`remove-button-${game.id}`}
              />
            </Stack>
          ))
        )}
      </Stack>
    </Screen>
  );
}
