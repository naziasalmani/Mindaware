// Notification Service - Handles all notification logic
// NOTE: Notifications are OFF by default and only sent when user explicitly enables them

const NOTIFICATION_MESSAGES = {
  dailyReminder: {
    title: 'Daily Check-in Time',
    body: 'Take a moment to check in with yourself and log your mood.',
    icon: '📅'
  },
  emergencyAlerts: {
    title: 'Crisis Support Available',
    body: 'We are here for you. If you need immediate help, reach out now.',
    icon: '🚨'
  },
  moodCheck: {
    title: 'Evening Mood Check',
    body: 'How are you feeling tonight? Take a moment to reflect.',
    icon: '🌙'
  },
  breathingReminder: {
    title: 'Breathing Exercise',
    body: 'Try a quick breathing exercise to calm your mind.',
    icon: '🧘'
  },
  motivationalQuotes: {
    title: 'Daily Motivation',
    body: 'You are stronger than you think. Keep pushing forward!',
    icon: '✨'
  },
  weeklyProgress: {
    title: 'Weekly Progress Summary',
    body: 'See how much you have accomplished this week!',
    icon: '📊'
  },
  chatbotSuggestions: {
    title: 'Support Suggestion',
    body: 'The chatbot has a helpful suggestion for you. Check it out!',
    icon: '💬'
  },
  communityUpdates: {
    title: 'Community Story',
    body: 'Read an inspiring success story from our community.',
    icon: '🌟'
  }
};

/**
 * Send a notification (only if permission is granted)
 */
export const sendNotification = (title, options = {}) => {
  if (!('Notification' in window)) {
    console.warn('This browser does not support notifications');
    return false;
  }

  if (Notification.permission !== 'granted') {
    console.warn('Notification permission not granted');
    return false;
  }

  try {
    new Notification(title, {
      icon: '🧠',
      badge: '🧠',
      ...options
    });
    return true;
  } catch (error) {
    console.error('Error sending notification:', error);
    return false;
  }
};

/**
 * Request notification permission from user
 */
export const requestNotificationPermission = async () => {
  if (!('Notification' in window)) {
    console.log('This browser does not support notifications');
    return false;
  }

  if (Notification.permission === 'granted') {
    return true;
  }

  if (Notification.permission !== 'denied') {
    try {
      const permission = await Notification.requestPermission();
      return permission === 'granted';
    } catch (error) {
      console.error('Notification permission error:', error);
      return false;
    }
  }

  return false;
};

/**
 * Send a predefined notification based on type
 */
export const sendPredefinedNotification = (notificationType) => {
  const message = NOTIFICATION_MESSAGES[notificationType];
  if (!message) {
    console.warn(`Unknown notification type: ${notificationType}`);
    return false;
  }

  return sendNotification(message.title, {
    body: message.body,
    tag: `mindaware-${notificationType}`
  });
};

/**
 * Check if it's time to send a scheduled notification
 */
export const shouldSendScheduledNotification = (notificationType, settings) => {
  const now = new Date();
  const currentHour = now.getHours();
  const currentMinutes = now.getMinutes();
  const currentTimeStr = `${String(currentHour).padStart(2, '0')}:${String(currentMinutes).padStart(2, '0')}`;

  // Check specific types and their times
  switch (notificationType) {
    case 'dailyReminder':
      return currentTimeStr === settings.dailyReminderTime;
    case 'moodCheck':
      return currentTimeStr === settings.moodCheckTime;
    case 'breathingReminder': {
      // Check if it's time based on frequency (in hours)
      const frequency = parseInt(settings.breathingFrequency) * 60; // convert to minutes
      const lastSentKey = `lastBreathingReminder_${new Date().toDateString()}`;
      const lastSent = localStorage.getItem(lastSentKey);
      
      if (!lastSent) return true;
      
      const lastSentTime = parseInt(lastSent);
      const timeSinceLastSent = now.getTime() - lastSentTime;
      return timeSinceLastSent >= (frequency * 60 * 1000); // convert to milliseconds
    }
    default:
      return false;
  }
};

/**
 * Set up a notification scheduler
 * Should be called from the main app component
 */
export const startNotificationScheduler = (settings) => {
  // Check every minute if a notification should be sent
  const intervalId = setInterval(() => {
    if (!settings.masterToggle) {
      return; // Don't send any notifications if master toggle is off
    }

    // Check each notification type
    Object.keys(settings).forEach(key => {
      if (key !== 'masterToggle' && settings[key]) {
        if (shouldSendScheduledNotification(key, settings)) {
          sendPredefinedNotification(key);
          
          // Mark as sent (for frequency-based notifications)
          if (key === 'breathingReminder') {
            const lastSentKey = `lastBreathingReminder_${new Date().toDateString()}`;
            localStorage.setItem(lastSentKey, now.getTime().toString());
          }
        }
      }
    });
  }, 60000); // Check every minute

  return intervalId;
};

/**
 * Get current notification permission status
 */
export const getNotificationPermissionStatus = () => {
  if (!('Notification' in window)) {
    return 'unsupported';
  }
  return Notification.permission;
};

/**
 * Check if notifications are supported by the browser
 */
export const areNotificationsSupported = () => {
  return 'Notification' in window;
};
