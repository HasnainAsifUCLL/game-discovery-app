import { useMemo, useState } from 'react';
import { Pressable, StyleSheet, View } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { Card } from './primitives/Card';
import { Radio } from './primitives/Radio';
import { Screen } from './primitives/Screen';
import { Stack } from './primitives/Stack';
import { Text } from './primitives/Text';
import { StyledButton } from './StyledButton';
import { useSettingsStore } from '../state/useSettingsStore';
import type { Audience } from '../state/useSettingsStore';
import { useColors } from '../hooks/useColors';
import { useTranslation } from '../hooks/useTranslation';
import { DEFAULT_MAX_PEGI, MAX_CHILD_AGE, MIN_CHILD_AGE, pegiForAge } from '../utils/gameFilter';
import type { Colors } from '../theme';

interface SetupChoiceProps {
  onDone?: () => void;
  withSafeArea?: boolean;
}

/** Asks who the games are for: for myself (every game) or for a child of a chosen age (games up to the matching PEGI). Shown once at the first login on a phone and again from Discover and the profile (Story_052, Story_053, Story_055, Story_056). */
export function SetupChoice({ onDone, withSafeArea = true }: SetupChoiceProps) {
  const colors = useColors();
  const styles = useMemo(() => createStyles(colors), [colors]);
  const { t } = useTranslation();
  const insets = useSafeAreaInsets();
  const savedAudience = useSettingsStore((state) => state.audience);
  const savedAge = useSettingsStore((state) => state.childAge);
  const completeSetup = useSettingsStore((state) => state.completeSetup);
  const [audience, setAudience] = useState<Audience>(savedAudience);
  const [age, setAge] = useState<number>(savedAge);

  /** Saves the answer. The age limit becomes the highest PEGI of the answer and the question is not asked again at the first login (Story_052, Story_053). */
  function start() {
    completeSetup(audience, age);
    onDone?.();
  }

  return (
    <View style={{ flex: 1, paddingTop: withSafeArea ? insets.top : 0, backgroundColor: colors.cream }}>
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
              <Radio
                label={t('setup.self')}
                value="me"
                selected={audience === 'me'}
                onSelect={() => setAudience('me')}
                testID="setup-self"
              />
              <Text size="sm" color={colors.muted}>{t('setup.selfHint', { pegi: DEFAULT_MAX_PEGI })}</Text>
            </Stack>
          </Card>
          <Card>
            <Stack gap="sm">
              <Radio
                label={t('setup.child')}
                value="child"
                selected={audience === 'child'}
                onSelect={() => setAudience('child')}
                testID="setup-child"
              />
              <Text size="sm" color={colors.muted}>{t('setup.childHint')}</Text>
              {audience === 'child' && (
                <Stack gap="sm">
                  <Text size="sm" weight="bold" color={colors.purple}>{t('setup.childAge')}</Text>
                  <View style={styles.stepper}>
                    <Pressable
                      onPress={() => setAge(Math.max(MIN_CHILD_AGE, age - 1))}
                      accessibilityRole="button"
                      accessibilityLabel={t('setup.younger')}
                      style={styles.stepButton}
                      testID="age-minus"
                    >
                      <Text size="xl" weight="bold">−</Text>
                    </Pressable>
                    <View testID="age-value">
                      <Text weight="bold" liveRegion="polite">{t('setup.years', { age })}</Text>
                    </View>
                    <Pressable
                      onPress={() => setAge(Math.min(MAX_CHILD_AGE, age + 1))}
                      accessibilityRole="button"
                      accessibilityLabel={t('setup.older')}
                      style={styles.stepButton}
                      testID="age-plus"
                    >
                      <Text size="xl" weight="bold">+</Text>
                    </Pressable>
                  </View>
                  <Text size="sm" color={colors.muted}>{t('setup.ageHint', { pegi: pegiForAge(age) })}</Text>
                </Stack>
              )}
            </Stack>
          </Card>
          <StyledButton label={t('setup.start')} onPress={start} testID="setup-start" />
        </Stack>
      </Screen>
    </View>
  );
}

function createStyles(colors: Colors) {
  return StyleSheet.create({
    stepper: { flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between', gap: 16 },
    stepButton: {
      width: 48,
      height: 48,
      borderRadius: 999,
      alignItems: 'center',
      justifyContent: 'center',
      borderWidth: 1,
      borderColor: colors.line,
      backgroundColor: colors.purpleSoft,
    },
  });
}
