// Notifications for payment reminders (no server needed).
// Phone, app open: we show the notification ourselves, right on time.
// Phone, app closed: Android shows it, but it can be some minutes late.
// Browser: the browser's own Notification shows them, while the page is open.

import * as Notifications from 'expo-notifications';
import { Platform } from 'react-native';
import { getReminderTime } from './helpers';

const isPhone = Platform.OS !== 'web';

// Show notifications even when the app is open
if (isPhone) {
  Notifications.setNotificationHandler({
    handleNotification: async () => ({
      shouldShowBanner: true,
      shouldShowList: true,
      shouldPlaySound: true,
      shouldSetBadge: false,
    }),
  });
}

// Browser only: ask the user to allow notifications
export function askBrowserPermission() {
  if (!isPhone && 'Notification' in window) {
    Notification.requestPermission();
  }
}

// Show a reminder notification now (called when a reminder is due and the app is open)
export async function showReminderNow(reminder) {
  const title = 'Payment reminder';
  const body = `${reminder.title} - LKR ${reminder.amount} is due now.`;
  try {
    if (isPhone) {
      // Cancel the waiting one first, so the user does not get it two times
      await cancelReminder(reminder.notificationId);
      await Notifications.scheduleNotificationAsync({
        // The same id replaces the old notification if it was already shown
        identifier: reminder.notificationId || reminder.id,
        content: { title, body },
        trigger: { channelId: 'reminders' }, // no time here = show now
      });
    } else if ('Notification' in window && Notification.permission === 'granted') {
      new Notification(title, { body });
    }
  } catch (error) {
    console.log('Show reminder error:', error);
  }
}

// Phone only: set a notification for the reminder's date and time.
// Returns the notification id, or null if it could not be set.
export async function scheduleReminder(reminder) {
  if (!isPhone) return null;
  try {
    // Android needs a channel. HIGH makes the notification pop up.
    if (Platform.OS === 'android') {
      await Notifications.setNotificationChannelAsync('reminders', {
        name: 'Payment reminders',
        importance: Notifications.AndroidImportance.HIGH,
      });
    }

    const permission = await Notifications.requestPermissionsAsync();
    if (!permission.granted) return null;

    return await Notifications.scheduleNotificationAsync({
      content: {
        title: 'Payment reminder',
        body: `${reminder.title} - LKR ${reminder.amount} is due now.`,
      },
      trigger: {
        type: Notifications.SchedulableTriggerInputTypes.DATE,
        date: getReminderTime(reminder),
        channelId: 'reminders',
      },
    });
  } catch (error) {
    console.log('Reminder error:', error);
    return null;
  }
}

// Stop the notification when its reminder is deleted
export async function cancelReminder(notificationId) {
  if (!isPhone || !notificationId) return;
  try {
    await Notifications.cancelScheduledNotificationAsync(notificationId);
  } catch (error) {
    console.log('Cancel error:', error);
  }
}
