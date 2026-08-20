export type NotificationCategory = 'survey' | 'reward' | 'promotional' | 'system';

export interface AppNotification {
  id: string;
  category: NotificationCategory;
  title: string;
  body: string;
  imageUrl: string | null;
  deepLink: string | null;
  read: boolean;
  createdAt: string;
}

export interface RegisterFcmTokenRequest {
  fcmToken: string;
  platform: 'android' | 'ios';
}

export interface NotificationPreferences {
  surveyNotifications: boolean;
  rewardNotifications: boolean;
  promotionalNotifications: boolean;
}
