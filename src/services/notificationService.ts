export const isNotificationsSupported = false;

export type NotificationResult = 'ok' | 'denied';

export async function enableDailyReminder(_title: string, _body: string): Promise<NotificationResult> {
  return 'denied';
}

export async function disableDailyReminder(): Promise<void> {}

/** The web version has no notifications, so there is no permission (Story_018, Story_020). */
export async function isNotificationPermissionGranted(): Promise<boolean> {
  return false;
}

export async function sendTestNotification(_title: string, _body: string): Promise<NotificationResult> {
  return 'denied';
}

export async function openPhoneSettings(): Promise<void> {}
