export const isNotificationsSupported = false;

export type NotificationResult = 'ok' | 'denied';

export async function enableDailyReminder(_title: string, _body: string): Promise<NotificationResult> {
  return 'denied';
}

export async function disableDailyReminder(): Promise<void> {}

export async function sendTestNotification(_title: string, _body: string): Promise<NotificationResult> {
  return 'denied';
}

export async function openPhoneSettings(): Promise<void> {}
