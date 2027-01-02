import { useEffect, useMemo, useState } from 'react';
import { View } from 'react-native';
import { Stack as RouterStack, useRouter } from 'expo-router';
import { Screen } from '../../src/components/primitives/Screen';
import { Stack } from '../../src/components/primitives/Stack';
import { Row } from '../../src/components/primitives/Row';
import { Text } from '../../src/components/primitives/Text';
import { Badge } from '../../src/components/primitives/Badge';
import { Spinner } from '../../src/components/primitives/Spinner';
import { EmptyState } from '../../src/components/primitives/EmptyState';
import { StyledButton } from '../../src/components/StyledButton';
import { ChoiceChips } from '../../src/components/ChoiceChips';
import { GameCard } from '../../src/components/GameCard';
import { GameDetailsSection } from '../../src/components/GameDetailsSection';
import { AudienceChip } from '../../src/components/AudienceChip';
import { SwipeableCard } from '../../src/components/SwipeableCard';
import { UndoToast } from '../../src/components/UndoToast';
import { getDiscoverGames } from '../../src/services/gameService';
import { Game } from '../../src/types/game';
import { useGameStore } from '../../src/state/useGameStore';
import { useSettingsStore } from '../../src/state/useSettingsStore';
import { filterGames, getGenresWithin } from '../../src/utils/gameFilter';
import { rankGames } from '../../src/utils/recommendations';
import { translateGenre } from '../../src/utils/gameText';
import { useColors } from '../../src/hooks/useColors';
import { useTranslation } from '../../src/hooks/useTranslation';

// A lower image on Discover, so the buttons stay in view on most phones (Story_039).
const DISCOVER_IMAGE_MAX_HEIGHT = 200;

// How long the message with "Undo" stays on the screen, in milliseconds (Story_049).
const NOTICE_DURATION = 6000;

interface LastAction {
  kind: 'like' | 'skip';
  id: Game['id'];
}

export default function DiscoverScreen() {
  const colors = useColors();
  const { t, language } = useTranslation();
  const router = useRouter();
  const [games, setGames] = useState<Game[]>([]);
  const [skippedIds, setSkippedIds] = useState<string[]>([]);
  const [dbStatus, setDbStatus] = useState<'checking' | 'online' | 'offline'>('checking');
  const [loadStatus, setLoadStatus] = useState<'loading' | 'ready' | 'error'>('loading');
  const [reloadKey, setReloadKey] = useState<number>(0);
  const [notice, setNotice] = useState<string>('');
  const [lastAction, setLastAction] = useState<LastAction | undefined>(undefined);
  const [problem, setProblem] = useState<string>('');
  const [isSaving, setIsSaving] = useState<boolean>(false);
  const [genre, setGenre] = useState<string>('');
  const [genresOpen, setGenresOpen] = useState<boolean>(false);
  const maxPegi = useSettingsStore((state) => state.maxPegi);
  const audience = useSettingsStore((state) => state.audience);
  const likeGame = useGameStore((state) => state.likeGame);
  const loadLikes = useGameStore((state) => state.loadLikes);
  const unlikeGame = useGameStore((state) => state.unlikeGame);
  const likedGames = useGameStore((state) => state.likedGames);
  const likesStatus = useGameStore((state) => state.likesStatus);
  const likesLoading = likesStatus === 'idle' || likesStatus === 'loading';

  // The database badge follows the loading of the games, so it is right again after "Try again" (Story_021).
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

  // Games you already liked are not shown again on Discover (Story_020). When the likes could not be loaded the list is empty, so all games are shown (Story_027).
  // Games above the age limit of Settings are hidden and the genre buttons filter the list (Story_042, Story_043).
  // The order follows the likes, so after each like the games that are left are put in a new order. Skipped games are not shown again until "Start over" (Story_045).
  const ranked = useMemo(() => rankGames(games, likedGames), [games, likedGames]);
  const { available, hiddenByPegi } = filterGames(ranked.map((item) => item.game), likedGames.map((liked) => liked.id), maxPegi, genre);
  const unseen = available.filter((item) => !skippedIds.includes(item.id));
  const genres = getGenresWithin(games, maxPegi);
  const genreChoices = [
    { value: '', label: t('discover.allGenres') },
    ...genres.map((name) => ({ value: name, label: translateGenre(name, language) })),
  ];
  const game = unseen[0];
  const likedTitle = ranked.find((item) => item.game.id === game?.id)?.likedTitle;

  // The message with "Undo" goes away by itself after a few seconds (Story_049).
  useEffect(() => {
    if (notice === '') {
      return;
    }
    const timer = setTimeout(() => {
      setNotice('');
      setLastAction(undefined);
    }, NOTICE_DURATION);
    return () => clearTimeout(timer);
  }, [notice]);

  // A new age limit can hide the genre that was chosen, and starts the list from the first game again.
  useEffect(() => {
    setSkippedIds([]);
    setGenre('');
    setGenresOpen(false);
  }, [maxPegi]);

  /** Shows only the games of the chosen genre, from the first one, and closes the list of genres. An empty choice shows all genres (Story_043, Story_050). */
  function chooseGenre(value: string) {
    setGenresOpen(false);
    setNotice('');
    setProblem('');
    setLastAction(undefined);
    setSkippedIds([]);
    setGenre(value);
  }

  /** Shows the next game and the message with "Undo". A skip is not saved (Story_018, Story_049). */
  function skipGame() {
    if (game === undefined) {
      return;
    }
    setProblem('');
    setLastAction({ kind: 'skip', id: game.id });
    setNotice(t('discover.skipped', { title: game.title }));
    setSkippedIds([...skippedIds, game.id]);
  }

  /** Saves the like and then shows the message. When saving fails the game stays and the user sees a message (Story_019, Story_024). */
  async function likeCurrentGame() {
    if (game === undefined) {
      return;
    }
    setProblem('');
    setIsSaving(true);
    try {
      // The liked game leaves the list, and the games that are left are put in a new order.
      await likeGame(game);
      setLastAction({ kind: 'like', id: game.id });
      setNotice(t('discover.added', { title: game.title }));
    } catch {
      setProblem(t('discover.likeFailed'));
    } finally {
      setIsSaving(false);
    }
  }

  /** Takes back the last like or the last skip. When removing the like fails the like stays and the user sees a message (Story_019, Story_049). */
  async function undoLast() {
    if (lastAction === undefined) {
      return;
    }
    setProblem('');
    if (lastAction.kind === 'skip') {
      setSkippedIds(skippedIds.filter((id) => id !== lastAction.id));
      setLastAction(undefined);
      setNotice('');
      return;
    }
    try {
      await unlikeGame(lastAction.id);
      setLastAction(undefined);
      setNotice('');
    } catch {
      setProblem(t('discover.undoFailed'));
    }
  }

  /** Shows the skipped games again from the first one (Story_018). */
  function startOver() {
    setNotice('');
    setProblem('');
    setLastAction(undefined);
    setSkippedIds([]);
  }

  return (
    <View style={{ flex: 1 }}>
    <Screen padding="lg" scrollToTopKey={game === undefined ? '' : game.id}>
      <RouterStack.Screen options={{ title: t('tab.discover') }} />
      <Stack gap="md">
        <Row justify="space-between" align="flex-start" gap="md">
          <Stack flex={1}>
            <Text size="sm" weight="bold" color={colors.purple}>
              {t('discover.eyebrow')}
            </Text>
            <Text size="xl" weight="bold" isHeading>
              {t('discover.title')}
            </Text>
          </Stack>
          <AudienceChip label={audience === 'child' ? t('setup.child') : t('setup.self')} onPress={() => router.push('/setup')} />
        </Row>
        <Badge
          label={t('discover.database', { status: t(`discover.status.${dbStatus}`) })}
          variant={dbStatus === 'online' ? 'success' : dbStatus === 'offline' ? 'error' : 'default'}
        />
        {loadStatus === 'ready' && (
          <Stack gap="sm">
            <StyledButton
              label={`${t('discover.genre')}: ${genreChoices.find((choice) => choice.value === genre)?.label ?? ''} ${genresOpen ? '▴' : '▾'}`}
              variant="secondary"
              onPress={() => setGenresOpen(!genresOpen)}
              testID="genre-toggle"
            />
            {genresOpen && (
              <ChoiceChips
                choices={genreChoices}
                selected={[genre]}
                onToggle={chooseGenre}
                testIDPrefix="genre-filter"
              />
            )}
          </Stack>
        )}
        {problem !== '' && (
          <Text color={colors.error} liveRegion="polite">
            {problem}
          </Text>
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
                : genre !== ''
                  ? t('discover.noMatchGenre')
                  : hiddenByPegi > 0
                    ? t('discover.noMatchPegi', { pegi: maxPegi })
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
              ) : genre !== '' ? (
                <StyledButton
                  label={t('discover.showAllGenres')}
                  variant="secondary"
                  onPress={() => chooseGenre('')}
                  testID="show-all-genres-button"
                />
              ) : undefined
            }
          />
        ) : (
          <>
            <SwipeableCard onSwipeLeft={skipGame} onSwipeRight={likeCurrentGame} disabled={isSaving}>
              <GameCard
                game={game}
                showDetails={false}
                imageMaxHeight={DISCOVER_IMAGE_MAX_HEIGHT}
                reason={likedTitle === undefined ? undefined : t('discover.becauseLiked', { title: likedTitle })}
              />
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
    {notice !== '' && lastAction !== undefined && (
      <UndoToast message={notice} undoLabel={t('discover.undo')} onUndo={undoLast} />
    )}
    </View>
  );
}
