import { useLocalSearchParams } from 'expo-router';
import { Screen } from '../../../src/components/primitives/Screen';
import { Stack } from '../../../src/components/primitives/Stack';
import { Row } from '../../../src/components/primitives/Row';
import { Text } from '../../../src/components/primitives/Text';
import { Badge } from '../../../src/components/primitives/Badge';
import { Card } from '../../../src/components/primitives/Card';
import { Spinner } from '../../../src/components/primitives/Spinner';
import { EmptyState } from '../../../src/components/primitives/EmptyState';
import { StyledButton } from '../../../src/components/StyledButton';
import { useGameDetails } from '../../../src/hooks/useGameDetails';
import { useColors } from '../../../src/hooks/useColors';
import { useTranslation } from '../../../src/hooks/useTranslation';

/** Shows all information of one game. Read only (Story_038, Story_039). */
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
          <Card>
            <Stack gap="md">
              <Text size="xl" weight="bold" isHeading>{state.game.title}</Text>
              <Stack gap="sm">
                <Text size="sm" weight="bold" color={colors.muted}>{t('details.genres')}</Text>
                <Row gap="sm" wrap>
                  {state.game.genres.map((genre) => (
                    <Badge key={genre} label={genre} />
                  ))}
                </Row>
              </Stack>
              <Stack gap="sm">
                <Text size="sm" weight="bold" color={colors.muted}>{t('details.platforms')}</Text>
                <Row gap="sm" wrap>
                  {state.game.platforms.map((platform) => (
                    <Badge key={platform} label={platform} variant="success" />
                  ))}
                </Row>
              </Stack>
              <Row gap="sm" wrap>
                <Badge label={t('game.pegi', { pegi: state.game.pegi })} variant="warning" />
                <Badge label={t('game.hours', { hours: state.game.playtimeHours })} variant="success" />
              </Row>
              <Stack gap="sm">
                <Text weight="bold" isHeading>{t('details.description')}</Text>
                <Text size="lg">{state.game.description}</Text>
              </Stack>
            </Stack>
          </Card>
        )}
      </Stack>
    </Screen>
  );
}
