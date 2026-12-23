import { Linking, Platform } from 'react-native';
import * as Notifications from 'expo-notifications';

export const isNotificationsSupported = true;

export type NotificationResult = 'ok' | 'denied';

const CHANNEL_ID = 'daily-reminder';
const REMINDER_HOUR = 18;
const REMINDER_MINUTE = 0;
const TEST_DELAY_SECONDS = 5;

Notifications.setNotificationHandler({
  handleNotification: async () => ({
    shouldShowAlert: true,
    shouldPlaySound: false,
    shouldSetBadge: false,
  }),
});

async function ensurePermission(): Promise<boolean> {
  if (Platform.OS === 'android') {
    await Notifications.setNotificationChannelAsync(CHANNEL_ID, {
      name: 'Reminders',
      importance: Notifications.AndroidImportance.DEFAULT,
    });
  }
  const current = await Notifications.getPermissionsAsync();
  if (current.granted) {
    return true;
  }
  const requested = await Notifications.requestPermissionsAsync();
  return requested.granted;
}

export async function enableDailyReminder(title: string, body: string): Promise<NotificationResult> {
  if (!(await ensurePermission())) {
    return 'denied';
  }
  await Notifications.cancelAllScheduledNotificationsAsync();
  await Notifications.scheduleNotificationAsync({
    content: { title, body },
    trigger: {
      type: Notifications.SchedulableTriggerInputTypes.DAILY,
      hour: REMINDER_HOUR,
      minute: REMINDER_MINUTE,
      channelId: CHANNEL_ID,
    },
  });
  return 'ok';
}

export async function disableDailyReminder(): Promise<void> {
  await Notifications.cancelAllScheduledNotificationsAsync();
}

export async function sendTestNotification(title: string, body: string): Promise<NotificationResult> {
  if (!(await ensurePermission())) {
    return 'denied';
  }
  await Notifications.scheduleNotificationAsync({
    content: { title, body },
    trigger: {
      type: Notifications.SchedulableTriggerInputTypes.TIME_INTERVAL,
      seconds: TEST_DELAY_SECONDS,
      channelId: CHANNEL_ID,
    },
  });
  return 'ok';
}

export async function openPhoneSettings(): Promise<void> {
  await Linking.openSettings();
}
