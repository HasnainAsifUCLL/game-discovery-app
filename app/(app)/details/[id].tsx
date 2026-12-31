import { View } from 'react-native';
import { useLocalSearchParams } from 'expo-router';
import { Screen } from '../../../src/components/primitives/Screen';
import { Stack } from '../../../src/components/primitives/Stack';
import { Card } from '../../../src/components/primitives/Card';
import { Spinner } from '../../../src/components/primitives/Spinner';
import { EmptyState } from '../../../src/components/primitives/EmptyState';
import { StyledButton } from '../../../src/components/StyledButton';
import { GameHero } from '../../../src/components/GameHero';
import { GameDetailsSection } from '../../../src/components/GameDetailsSection';
import { useGameDetails } from '../../../src/hooks/useGameDetails';
import { useColors } from '../../../src/hooks/useColors';
import { useTranslation } from '../../../src/hooks/useTranslation';

/** Shows all information of one game. Read only (Story_030, Story_031). */
export default function DetailScreen() {
  const { id } = useLocalSearchParams<{ id: string }>();
  const colors = useColors();
  const { t } = useTranslation();
  const { state, reload } = useGameDetails(id);

  return (
    <Screen padding="lg">
      <Stack gap="md">
        {state.status === 'loading' && <Spinner size="large" color={colors.purple} />}
        {state.status === 'error' && (
          <EmptyState
            title={t('details.errorTitle')}
            description={t('discover.errorDescription')}
            action={<StyledButton label={t('discover.tryAgain')} onPress={reload} testID="details-try-again-button" />}
          />
        )}
        {state.status === 'notFound' && (
          <EmptyState title={t('details.notFoundTitle')} description={t('details.notFoundDescription')} />
        )}
        {state.status === 'ready' && (
          <View testID="details-content">
          <Card flush>
            <GameHero title={state.game.title} genres={state.game.genres} imageUrl={state.game.imageUrl} isHeading />
            <Stack gap="md" padding="md">
              <GameDetailsSection game={state.game} />
            </Stack>
          </Card>
          </View>
        )}
      </Stack>
    </Screen>
  );
}
