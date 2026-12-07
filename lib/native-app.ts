// The iOS shell loads the live site; WKWebView has no web Notification or Push, so use local notifications.
const SESSION_END_ID = 1;
const DAILY_REMINDER_ID = 2;

export function isNativeApp() {
  const bridge = (globalThis as { Capacitor?: { isNativePlatform?: () => boolean } }).Capacitor;
  return Boolean(bridge?.isNativePlatform?.());
}

// Never return the plugin object from a promise: its proxy looks like a thenable.
const load = () => import("@capacitor/local-notifications");

export async function requestNativeNotificationPermission() {
  const { LocalNotifications } = await load();
  return (await LocalNotifications.requestPermissions()).display === "granted";
}

export async function scheduleNativeDailyReminder(time: string) {
  const [hour, minute] = time.split(":").map(Number);
  const { LocalNotifications } = await load();
  await LocalNotifications.schedule({
    notifications: [{
      id: DAILY_REMINDER_ID,
      title: "Focus Quest",
      body: "오늘의 모험을 시작할 시간이에요.",
      schedule: { on: { hour, minute }, repeats: true },
    }],
  });
}

export async function cancelNativeDailyReminder() {
  const { LocalNotifications } = await load();
  await LocalNotifications.cancel({ notifications: [{ id: DAILY_REMINDER_ID }] });
}

export async function scheduleNativeSessionEnd(endAt: number, title: string, body: string) {
  if (endAt <= Date.now()) return;
  const { LocalNotifications } = await load();
  await LocalNotifications.schedule({
    notifications: [{ id: SESSION_END_ID, title, body, schedule: { at: new Date(endAt) } }],
  });
}

export async function cancelNativeSessionEnd() {
  const { LocalNotifications } = await load();
  await LocalNotifications.cancel({ notifications: [{ id: SESSION_END_ID }] });
}
