import { useEffect } from 'react';
import { Slot } from 'expo-router';
import { StatusBar } from 'expo-status-bar';
import { SafeAreaProvider } from 'react-native-safe-area-context';
import { Spinner } from '../src/components/primitives/Spinner';
import { Stack } from '../src/components/primitives/Stack';
import { useAuthStore } from '../src/state/useAuthStore';
import { useColors, useIsDark } from '../src/hooks/useColors';
import { useTranslation } from '../src/hooks/useTranslation';
import { useSettingsStore } from '../src/state/useSettingsStore';
import {
  enableDailyReminder,
  isNotificationPermissionGranted,
  isNotificationsSupported,
} from '../src/services/notificationService';

/** Restores the session when the app starts and shows a loading indicator meanwhile (Story_003). */
export default function RootLayout() {
  const colors = useColors();
  const isDark = useIsDark();
  const isRestoring = useAuthStore((state) => state.isRestoring);
  const restore = useAuthStore((state) => state.restore);
  const remindersEnabled = useSettingsStore((state) => state.remindersEnabled);
  const { t } = useTranslation();

  useEffect(() => {
    void restore();
  }, [restore]);

  /** Plans the daily reminder again each time the app starts while it is on, so a reminder the phone dropped (for example after a restart) comes back. It replaces the existing reminder and never asks for permission (Story_036). */
  useEffect(() => {
    async function planAgain() {
      if (!isNotificationsSupported || !remindersEnabled) {
        return;
      }
      try {
        if (await isNotificationPermissionGranted()) {
          await enableDailyReminder(t('notification.title'), t('notification.body'));
        }
      } catch {
        // Planning again is a help; when it fails the reminder that is already planned stays as it was.
      }
    }
    void planAgain();
    // Only when the app starts: later changes are handled on the Settings screen.
  }, []);

  return (
    <SafeAreaProvider>
      <StatusBar style={isDark ? 'light' : 'dark'} />
      {isRestoring ? (
        <Stack flex={1} justify="center">
          <Spinner size="large" color={colors.purple} />
        </Stack>
      ) : (
        <Slot />
      )}
    </SafeAreaProvider>
  );
}
