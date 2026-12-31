import { useState } from 'react';
import { Stack as RouterStack } from 'expo-router';
import { useAuthStore } from '../../src/state/useAuthStore';
import { useSettingsStore } from '../../src/state/useSettingsStore';
import type { LanguageChoice, ThemeMode } from '../../src/state/useSettingsStore';
import type { TranslationKey } from '../../src/i18n/translations';
import { Card } from '../../src/components/primitives/Card';
import { InputField } from '../../src/components/primitives/InputField';
import { Radio } from '../../src/components/primitives/Radio';
import { Screen } from '../../src/components/primitives/Screen';
import { Stack } from '../../src/components/primitives/Stack';
import { Text } from '../../src/components/primitives/Text';
import { StyledButton } from '../../src/components/StyledButton';
import { useColors } from '../../src/hooks/useColors';
import { useTranslation } from '../../src/hooks/useTranslation';
import { isNameTooLong } from '../../src/utils/validation';
import { PEGI_LEVELS } from '../../src/utils/gameFilter';
import { useGameStore } from '../../src/state/useGameStore';
import { getProfileStats } from '../../src/utils/profileStats';
import { translateGenre } from '../../src/utils/gameText';

const themeOptions: { value: ThemeMode; label: TranslationKey }[] = [
  { value: 'system', label: 'theme.system' },
  { value: 'light', label: 'theme.light' },
  { value: 'dark', label: 'theme.dark' },
];

const languageOptions: { value: LanguageChoice; label: TranslationKey }[] = [
  { value: 'system', label: 'language.system' },
  { value: 'en', label: 'language.en' },
  { value: 'nl', label: 'language.nl' },
];

/** Checks that a value is one of the appearance choices (Story_012). */
function isThemeMode(value: string): value is ThemeMode {
  return themeOptions.some((option) => option.value === value);
}

/** Checks that a value is one of the language choices (Story_013). */
function isLanguageChoice(value: string): value is LanguageChoice {
  return languageOptions.some((option) => option.value === value);
}

export default function SettingsScreen() {
  const colors = useColors();
  const { t, tError, language: appLanguage } = useTranslation();
  const user = useAuthStore((state) => state.user);
  const updateName = useAuthStore((state) => state.updateName);
  const logout = useAuthStore((state) => state.logout);
  const themeMode = useSettingsStore((state) => state.themeMode);
  const language = useSettingsStore((state) => state.language);
  const setThemeMode = useSettingsStore((state) => state.setThemeMode);
  const setLanguage = useSettingsStore((state) => state.setLanguage);
  const resetSettings = useSettingsStore((state) => state.reset);
  const maxPegi = useSettingsStore((state) => state.maxPegi);
  const setMaxPegi = useSettingsStore((state) => state.setMaxPegi);
  const likedGames = useGameStore((state) => state.likedGames);
  const stats = getProfileStats(likedGames);
  const [name, setName] = useState(user?.name ?? '');
  const [nameError, setNameError] = useState<string | undefined>(undefined);
  const [message, setMessage] = useState('');
  const [isSaving, setIsSaving] = useState(false);
  const [logoutFailed, setLogoutFailed] = useState(false);

  /** Saves the name after checking it: not empty and at most 50 characters. Shows a message when saving fails (Story_010, Story_011). */
  const handleSave = async () => {
    setMessage('');
    if (name.trim() === '') {
      setNameError(t('validation.name'));
      return;
    }
    if (isNameTooLong(name.trim())) {
      setNameError(t('validation.nameTooLong'));
      return;
    }
    setNameError(undefined);
    setIsSaving(true);
    try {
      await updateName(name.trim());
      setMessage(t('settings.saved'));
    } catch (error) {
      setNameError(tError(error));
    } finally {
      setIsSaving(false);
    }
  };

  /** Logs the user out. When it fails the user stays logged in and sees a message (Story_004, Story_007). */
  const handleLogout = async () => {
    setLogoutFailed(false);
    try {
      await logout();
    } catch {
      setLogoutFailed(true);
    }
  };

  /** Puts appearance and language back to the defaults. The name does not change (Story_015). */
  const handleReset = () => {
    resetSettings();
  };

  return (
    <Screen padding="lg">
      <RouterStack.Screen options={{ title: t('tab.settings') }} />
      <Stack gap="lg">
        <Stack>
          <Text size="sm" weight="bold" color={colors.purple}>
            {t('settings.eyebrow')}
          </Text>
          <Text size="xl" weight="bold" isHeading>
            {t('settings.title')}
          </Text>
        </Stack>

        <Card>
          <Stack gap="md">
            <Stack>
              <Text size="sm" color={colors.muted}>{t('settings.email')}</Text>
              <Text weight="medium">{user?.email ?? ''}</Text>
            </Stack>
            <InputField
              label={t('field.name')}
              value={name}
              onChangeText={setName}
              error={nameError}
              testID="settings-name-input"
            />
            {message !== '' && <Text color={colors.purple} liveRegion="polite">{message}</Text>}
            <StyledButton label={t('settings.saveName')} onPress={handleSave} isLoading={isSaving} testID="save-name-button" />
          </Stack>
        </Card>

        <Card>
          <Stack gap="sm">
            <Text weight="bold" isHeading>{t('settings.statsTitle')}</Text>
            {stats.likedCount === 0 ? (
              <Text size="sm" color={colors.muted}>{t('settings.statsEmpty')}</Text>
            ) : (
              <>
                <Text>{t('settings.statsLiked', { count: stats.likedCount })}</Text>
                <Text>{t('settings.statsGenre', { genre: translateGenre(stats.favouriteGenre ?? '', appLanguage) })}</Text>
                <Text>{t('settings.statsPegi', { pegi: stats.highestPegi ?? 0 })}</Text>
              </>
            )}
          </Stack>
        </Card>

        <Card>
          <Stack gap="md">
            <Stack gap="sm">
              <Text weight="bold" isHeading>{t('settings.preferences')}</Text>
              <Text size="sm" color={colors.muted}>{t('settings.preferencesHint')}</Text>
            </Stack>
            <Stack gap="sm">
              <Text weight="bold">{t('settings.maxPegi')}</Text>
              <Text size="sm" color={colors.muted}>{t('settings.maxPegiHint')}</Text>
              {PEGI_LEVELS.map((level) => (
                <Radio
                  key={level}
                  label={t('settings.pegiOption', { pegi: level })}
                  value={String(level)}
                  testID={`max-pegi-${level}`}
                  selected={maxPegi === level}
                  onSelect={() => setMaxPegi(level)}
                />
              ))}
            </Stack>
          </Stack>
        </Card>

        <Card>
          <Stack gap="sm">
            <Text weight="bold">{t('settings.appearance')}</Text>
            <Text size="sm" color={colors.muted}>{t('settings.appearanceHint')}</Text>
            {themeOptions.map((option) => (
              <Radio
                key={option.value}
                label={t(option.label)}
                value={option.value}
                testID={`theme-${option.value}`}
                selected={themeMode === option.value}
                onSelect={(value) => {
                  if (isThemeMode(value)) {
                    setThemeMode(value);
                  }
                }}
              />
            ))}
          </Stack>
        </Card>

        <Card>
          <Stack gap="sm">
            <Text weight="bold">{t('settings.language')}</Text>
            <Text size="sm" color={colors.muted}>{t('settings.languageHint')}</Text>
            {languageOptions.map((option) => (
              <Radio
                key={option.value}
                label={t(option.label)}
                value={option.value}
                testID={`language-${option.value}`}
                selected={language === option.value}
                onSelect={(value) => {
                  if (isLanguageChoice(value)) {
                    setLanguage(value);
                  }
                }}
              />
            ))}
          </Stack>
        </Card>

        <StyledButton
          label={t('settings.reset')}
          variant="secondary"
          onPress={handleReset}
          testID="reset-settings-button"
        />
        {logoutFailed && <Text color={colors.error} liveRegion="polite">{t('settings.logoutFailed')}</Text>}
        <StyledButton
          label={t('settings.logout')}
          variant="secondary"
          onPress={handleLogout}
          testID="logout-button"
        />
      </Stack>
    </Screen>
  );
}
