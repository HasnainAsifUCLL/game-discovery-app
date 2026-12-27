import { useEffect, useState } from 'react';
import { Stack as RouterStack } from 'expo-router';
import { Screen } from '../../src/components/primitives/Screen';
import { Stack } from '../../src/components/primitives/Stack';
import { Row } from '../../src/components/primitives/Row';
import { Text } from '../../src/components/primitives/Text';
import { Badge } from '../../src/components/primitives/Badge';
import { Spinner } from '../../src/components/primitives/Spinner';
import { EmptyState } from '../../src/components/primitives/EmptyState';
import { StyledButton } from '../../src/components/StyledButton';
import { GameCard } from '../../src/components/GameCard';
import { GameDetailsSection } from '../../src/components/GameDetailsSection';
import { SwipeableCard } from '../../src/components/SwipeableCard';
import { getDiscoverGames } from '../../src/services/gameService';
import { Game } from '../../src/types/game';
import { useGameStore } from '../../src/state/useGameStore';
import { useColors } from '../../src/hooks/useColors';
import { useTranslation } from '../../src/hooks/useTranslation';

export default function DiscoverScreen() {
  const colors = useColors();
  const { t } = useTranslation();
  const [games, setGames] = useState<Game[]>([]);
  const [index, setIndex] = useState<number>(0);
  const [dbStatus, setDbStatus] = useState<'checking' | 'online' | 'offline'>('checking');
  const [loadStatus, setLoadStatus] = useState<'loading' | 'ready' | 'error'>('loading');
  const [reloadKey, setReloadKey] = useState<number>(0);
  const [notice, setNotice] = useState<string>('');
  const [lastLikedId, setLastLikedId] = useState<Game['id'] | undefined>(undefined);
  const [problem, setProblem] = useState<string>('');
  const [isSaving, setIsSaving] = useState<boolean>(false);
  const likeGame = useGameStore((state) => state.likeGame);
  const loadLikes = useGameStore((state) => state.loadLikes);
  const unlikeGame = useGameStore((state) => state.unlikeGame);
  const likedGames = useGameStore((state) => state.likedGames);
  const likesStatus = useGameStore((state) => state.likesStatus);
  const likesLoading = likesStatus === 'idle' || likesStatus === 'loading';

  // The database badge follows the loading of the games, so it is right again after "Try again" (Story_028).
  useEffect(() => {
    async function load() {
      setLoadStatus('loading');
      setDbStatus('checking');
      try {
        const result = await getDiscoverGames();
        setGames(result);
        setLoadStatus('ready');
        setDbStatus('online');
      } catch {
        setLoadStatus('error');
        setDbStatus('offline');
      }
    }
    load();
  }, [reloadKey]);

  // Games you already liked are not shown again on Discover (Story_027). When the likes could not be loaded the list is empty, so all games are shown (Story_034).
  const available = games.filter((item) => !likedGames.some((liked) => liked.id === item.id));
  const game = available[index];

  /** Shows the next game. A skip is not saved (Story_025). */
  function skipGame() {
    setNotice('');
    setProblem('');
    setLastLikedId(undefined);
    setIndex(index + 1);
  }

  /** Saves the like and then shows the message. When saving fails the game stays and the user sees a message (Story_026, Story_031). */
  async function likeCurrentGame() {
    if (game === undefined) {
      return;
    }
    setProblem('');
    setIsSaving(true);
    try {
      // The liked game leaves the list, so the same index now points to the next game.
      await likeGame(game);
      setLastLikedId(game.id);
      setNotice(t('discover.added', { title: game.title }));
    } catch {
      setProblem(t('discover.likeFailed'));
    } finally {
      setIsSaving(false);
    }
  }

  /** Removes the last like again. When that fails the like stays and the user sees a message (Story_026). */
  async function undoLike() {
    if (lastLikedId === undefined) {
      return;
    }
    setProblem('');
    try {
      await unlikeGame(lastLikedId);
      setLastLikedId(undefined);
      setNotice('');
    } catch {
      setProblem(t('discover.undoFailed'));
    }
  }

  /** Shows the skipped games again from the first one (Story_025). */
  function startOver() {
    setNotice('');
    setProblem('');
    setLastLikedId(undefined);
    setIndex(0);
  }

  return (
    <Screen padding="lg" scrollToTopKey={game === undefined ? '' : game.id}>
      <RouterStack.Screen options={{ title: t('tab.discover') }} />
      <Stack gap="md">
        <Stack>
          <Text size="sm" weight="bold" color={colors.purple}>
            {t('discover.eyebrow')}
          </Text>
          <Text size="xl" weight="bold" isHeading>
            {t('discover.title')}
          </Text>
        </Stack>
        <Badge
          label={t('discover.database', { status: t(`discover.status.${dbStatus}`) })}
          variant={dbStatus === 'online' ? 'success' : dbStatus === 'offline' ? 'error' : 'default'}
        />
        {problem !== '' && (
          <Text color={colors.error} liveRegion="polite">
            {problem}
          </Text>
        )}
        {notice !== '' && (
          <Stack gap="sm">
            <Badge label={notice} variant="success" announce />
            {lastLikedId !== undefined && (
              <StyledButton label={t('discover.undo')} variant="secondary" onPress={undoLike} testID="undo-button" />
            )}
          </Stack>
        )}

        {loadStatus === 'loading' || likesLoading ? (
          <Spinner size="large" color={colors.purple} />
        ) : loadStatus === 'error' ? (
          <EmptyState
            title={t('discover.errorTitle')}
            description={t('discover.errorDescription')}
            action={
              <StyledButton
                label={t('discover.tryAgain')}
                onPress={() => {
                  setReloadKey(reloadKey + 1);
                  if (likesStatus === 'error') {
                    void loadLikes();
                  }
                }}
                testID="try-again-button"
              />
            }
          />
        ) : game === undefined ? (
          <EmptyState
            title={t('discover.noMoreTitle')}
            description={
              available.length > 0
                ? t('discover.skippedRest')
                : t('discover.likedAll')
            }
            action={
              available.length > 0 ? (
                <StyledButton
                  label={t('discover.startOver')}
                  variant="secondary"
                  onPress={startOver}
                  testID="start-over-button"
                />
              ) : undefined
            }
          />
        ) : (
          <>
            <SwipeableCard onSwipeLeft={skipGame} onSwipeRight={likeCurrentGame} disabled={isSaving}>
              <GameCard game={game} showDetails={false} />
            </SwipeableCard>
            <Row gap="md">
              <Stack flex={1}>
                <StyledButton label={t('discover.skip')} variant="secondary" onPress={skipGame} testID="skip-button" />
              </Stack>
              <Stack flex={1}>
                <StyledButton label={t('discover.like')} onPress={likeCurrentGame} isLoading={isSaving} testID="like-button" />
              </Stack>
            </Row>
            <Text size="sm" color={colors.muted} align="center">
              {t('discover.swipeHint')}
            </Text>
            <GameDetailsSection game={game} />
          </>
        )}
      </Stack>
    </Screen>
  );
}
