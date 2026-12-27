import { useState } from 'react';
import { Stack as RouterStack, useRouter } from 'expo-router';
import { Screen } from '../../src/components/primitives/Screen';
import { Stack } from '../../src/components/primitives/Stack';
import { Text } from '../../src/components/primitives/Text';
import { Spinner } from '../../src/components/primitives/Spinner';
import { EmptyState } from '../../src/components/primitives/EmptyState';
import { StyledButton } from '../../src/components/StyledButton';
import { GameCard } from '../../src/components/GameCard';
import { Game } from '../../src/types/game';
import { useGameStore } from '../../src/state/useGameStore';
import { useColors } from '../../src/hooks/useColors';
import { useTranslation } from '../../src/hooks/useTranslation';

export default function MyGamesScreen() {
  const colors = useColors();
  const router = useRouter();
  const { t } = useTranslation();
  const [problem, setProblem] = useState<string>('');
  const games = useGameStore((state) => state.likedGames);
  const likesStatus = useGameStore((state) => state.likesStatus);
  const loadLikes = useGameStore((state) => state.loadLikes);
  const unlikeGame = useGameStore((state) => state.unlikeGame);
  const likesLoading = likesStatus === 'idle' || likesStatus === 'loading';

  /** Removes a game from My Games. When that fails the game stays and the user sees a message (Story_030). */
  async function removeGame(id: Game['id']) {
    setProblem('');
    try {
      await unlikeGame(id);
    } catch {
      setProblem(t('myGames.removeFailed'));
    }
  }

  return (
    <Screen padding="lg">
      <RouterStack.Screen options={{ title: t('tab.myGames') }} />
      <Stack gap="md">
        <Stack>
          <Text size="sm" weight="bold" color={colors.purple}>
            {t('myGames.eyebrow')}
          </Text>
          <Text size="xl" weight="bold" isHeading>
            {t('myGames.title')}
          </Text>
        </Stack>

        {problem !== '' && (
          <Text color={colors.error} liveRegion="polite">
            {problem}
          </Text>
        )}

        {likesLoading ? (
          <Spinner size="large" color={colors.purple} />
        ) : likesStatus === 'error' ? (
          <EmptyState
            title={t('myGames.errorTitle')}
            description={t('discover.errorDescription')}
            action={
              <StyledButton
                label={t('discover.tryAgain')}
                onPress={() => {
                  void loadLikes();
                }}
                testID="my-games-try-again-button"
              />
            }
          />
        ) : games.length === 0 ? (
          <EmptyState
            title={t('myGames.emptyTitle')}
            description={t('myGames.emptyDescription')}
          />
        ) : (
          games.map((game) => (
            <Stack key={game.id} gap="sm">
              <GameCard game={game} onPress={() => router.push(`/details/${game.id}`)} />
              <StyledButton
                label={t('myGames.remove')}
                variant="secondary"
                onPress={() => removeGame(game.id)}
                testID={`remove-button-${game.id}`}
              />
            </Stack>
          ))
        )}
      </Stack>
    </Screen>
  );
}
