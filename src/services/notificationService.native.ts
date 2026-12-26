import { Linking, Platform } from 'react-native';
import * as Notifications from 'expo-notifications';

export const isNotificationsSupported = true;

export type NotificationResult = 'ok' | 'denied';

const CHANNEL_ID = 'daily-reminder';
const REMINDER_ID = 'daily-reminder-notification';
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

/** Makes sure the Android channel exists and the permission for notifications is granted, asking for it when needed (Story_016, Story_017, Story_019). */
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

/** Plans the reminder every day at 18:00 with a fixed identifier, so only this notification is replaced. Returns 'denied' without permission (Story_016, Story_019, Story_021, Story_022). */
export async function enableDailyReminder(title: string, body: string): Promise<NotificationResult> {
  if (!(await ensurePermission())) {
    return 'denied';
  }
  await Notifications.cancelScheduledNotificationAsync(REMINDER_ID);
  await Notifications.scheduleNotificationAsync({
    identifier: REMINDER_ID,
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

/** Cancels only the daily reminder and leaves other planned notifications alone (Story_016, Story_022). */
export async function disableDailyReminder(): Promise<void> {
  await Notifications.cancelScheduledNotificationAsync(REMINDER_ID);
}

/** Tells whether the phone currently allows notifications, without asking (Story_020). */
export async function isNotificationPermissionGranted(): Promise<boolean> {
  const current = await Notifications.getPermissionsAsync();
  return current.granted;
}

/** Shows a test notification after 5 seconds. Returns 'denied' without permission (Story_017, Story_019). */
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

/** Opens the settings of the phone so the user can allow notifications (Story_019). */
export async function openPhoneSettings(): Promise<void> {
  await Linking.openSettings();
}
