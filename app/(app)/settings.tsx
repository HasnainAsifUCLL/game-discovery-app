import { useState } from 'react';
import { Stack as RouterStack } from 'expo-router';
import { useAuthStore } from '../../src/state/useAuthStore';
import { useSettingsStore } from '../../src/state/useSettingsStore';
import type { LanguageChoice, ThemeMode } from '../../src/state/useSettingsStore';
import type { TranslationKey } from '../../src/i18n/translations';
import { Card } from '../../src/components/primitives/Card';
import { Checkbox } from '../../src/components/primitives/Checkbox';
import { InputField } from '../../src/components/primitives/InputField';
import { Radio } from '../../src/components/primitives/Radio';
import { Screen } from '../../src/components/primitives/Screen';
import { Stack } from '../../src/components/primitives/Stack';
import { Text } from '../../src/components/primitives/Text';
import { StyledButton } from '../../src/components/StyledButton';
import {
  disableDailyReminder,
  enableDailyReminder,
  isNotificationsSupported,
  openPhoneSettings,
  sendTestNotification,
} from '../../src/services/notificationService';
import { useColors } from '../../src/hooks/useColors';
import { useTranslation } from '../../src/hooks/useTranslation';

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

function isThemeMode(value: string): value is ThemeMode {
  return themeOptions.some((option) => option.value === value);
}

function isLanguageChoice(value: string): value is LanguageChoice {
  return languageOptions.some((option) => option.value === value);
}

export default function SettingsScreen() {
  const colors = useColors();
  const { t, tError } = useTranslation();
  const user = useAuthStore((state) => state.user);
  const updateName = useAuthStore((state) => state.updateName);
  const logout = useAuthStore((state) => state.logout);
  const themeMode = useSettingsStore((state) => state.themeMode);
  const language = useSettingsStore((state) => state.language);
  const setThemeMode = useSettingsStore((state) => state.setThemeMode);
  const setLanguage = useSettingsStore((state) => state.setLanguage);
  const remindersEnabled = useSettingsStore((state) => state.remindersEnabled);
  const setRemindersEnabled = useSettingsStore((state) => state.setRemindersEnabled);
  const resetSettings = useSettingsStore((state) => state.reset);
  const [name, setName] = useState(user?.name ?? '');
  const [nameError, setNameError] = useState<string | undefined>(undefined);
  const [message, setMessage] = useState('');
  const [isSaving, setIsSaving] = useState(false);
  const [notificationMessage, setNotificationMessage] = useState('');
  const [permissionDenied, setPermissionDenied] = useState(false);
  const [logoutFailed, setLogoutFailed] = useState(false);

  const handleSave = async () => {
    setMessage('');
    if (name.trim() === '') {
      setNameError(t('validation.name'));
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

  const handleReminderChange = async (checked: boolean) => {
    setNotificationMessage('');
    setPermissionDenied(false);
    if (!checked) {
      await disableDailyReminder();
      setRemindersEnabled(false);
      return;
    }
    const result = await enableDailyReminder(t('notification.title'), t('notification.body'));
    if (result === 'denied') {
      setPermissionDenied(true);
      setRemindersEnabled(false);
      return;
    }
    setRemindersEnabled(true);
  };

  const handleTestNotification = async () => {
    setNotificationMessage('');
    setPermissionDenied(false);
    const result = await sendTestNotification(t('notification.title'), t('notification.body'));
    if (result === 'denied') {
      setPermissionDenied(true);
      return;
    }
    setNotificationMessage(t('settings.testSent'));
  };

  const handleReset = () => {
    void disableDailyReminder();
    resetSettings();
    setNotificationMessage('');
    setPermissionDenied(false);
  };

  return (
    <Screen padding="lg">
      <RouterStack.Screen options={{ title: t('tab.settings') }} />
      <Stack gap="lg">
        <Stack>
          <Text size="sm" weight="bold" color={colors.purple}>
            {t('settings.eyebrow')}
          </Text>
          <Text size="xl" weight="bold">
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
            {message !== '' && <Text color={colors.purple}>{message}</Text>}
            <StyledButton label={t('settings.saveName')} onPress={handleSave} isLoading={isSaving} testID="save-name-button" />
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

        <Card>
          <Stack gap="sm">
            <Text weight="bold">{t('settings.notifications')}</Text>
            <Text size="sm" color={colors.muted}>{t('settings.notificationsHint')}</Text>
            {isNotificationsSupported ? (
              <>
                <Checkbox
                  label={t('settings.dailyReminder')}
                  checked={remindersEnabled}
                  testID="daily-reminder-checkbox"
                  onChange={(checked) => void handleReminderChange(checked)}
                />
                <StyledButton
                  label={t('settings.testNotification')}
                  variant="secondary"
                  onPress={() => void handleTestNotification()}
                  testID="test-notification-button"
                />
                {notificationMessage !== '' && <Text color={colors.purple}>{notificationMessage}</Text>}
                {permissionDenied && (
                  <>
                    <Text color={colors.error}>{t('settings.notificationsDenied')}</Text>
                    <StyledButton
                      label={t('settings.openPhoneSettings')}
                      variant="secondary"
                      onPress={() => void openPhoneSettings()}
                    />
                  </>
                )}
              </>
            ) : (
              <Text size="sm">{t('settings.notificationsWebOnly')}</Text>
            )}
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
