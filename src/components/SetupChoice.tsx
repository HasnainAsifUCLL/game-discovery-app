import { View } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { Card } from './primitives/Card';
import { Screen } from './primitives/Screen';
import { Stack } from './primitives/Stack';
import { Text } from './primitives/Text';
import { StyledButton } from './StyledButton';
import { useSettingsStore } from '../state/useSettingsStore';
import { useColors } from '../hooks/useColors';
import { useTranslation } from '../hooks/useTranslation';
import { CHILD_MAX_PEGI, DEFAULT_MAX_PEGI } from '../utils/gameFilter';

/** Asks once, after the first login on this phone, who the games are for. The answer sets the age limit and can be changed later in Settings (Story_053, Story_054). */
export function SetupChoice() {
  const colors = useColors();
  const { t } = useTranslation();
  const insets = useSafeAreaInsets();
  const completeSetup = useSettingsStore((state) => state.completeSetup);

  return (
    <View style={{ flex: 1, paddingTop: insets.top, backgroundColor: colors.cream }}>
      <Screen padding="lg">
        <Stack gap="lg">
          <Stack>
            <Text size="sm" weight="bold" color={colors.purple}>
              {t('setup.eyebrow')}
            </Text>
            <Text size="xl" weight="bold" isHeading>
              {t('setup.title')}
            </Text>
            <Text color={colors.muted}>{t('setup.hint')}</Text>
          </Stack>
          <Card>
            <Stack gap="sm">
              <Text weight="bold">{t('setup.self')}</Text>
              <Text size="sm" color={colors.muted}>{t('setup.selfHint', { pegi: DEFAULT_MAX_PEGI })}</Text>
              <StyledButton label={t('setup.self')} onPress={() => completeSetup(DEFAULT_MAX_PEGI)} testID="setup-self" />
            </Stack>
          </Card>
          <Card>
            <Stack gap="sm">
              <Text weight="bold">{t('setup.child')}</Text>
              <Text size="sm" color={colors.muted}>{t('setup.childHint', { pegi: CHILD_MAX_PEGI })}</Text>
              <StyledButton label={t('setup.child')} onPress={() => completeSetup(CHILD_MAX_PEGI)} testID="setup-child" />
            </Stack>
          </Card>
        </Stack>
      </Screen>
    </View>
  );
}
