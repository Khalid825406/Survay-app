import { apiClient } from './client';
import { endpoints } from './endpoints';
import { NotificationPreferences, User } from '@/types';

export const profileApi = {
  getMe: (): Promise<User> => apiClient.get<User>(endpoints.profile.me).then(res => res.data),

  updateProfile: (payload: Partial<Pick<User, 'name' | 'email' | 'avatarUrl'>>): Promise<User> =>
    apiClient.patch<User>(endpoints.profile.update, payload).then(res => res.data),

  getNotificationPreferences: (): Promise<NotificationPreferences> =>
    apiClient.get<NotificationPreferences>(endpoints.profile.notificationPreferences).then(res => res.data),

  updateNotificationPreferences: (payload: NotificationPreferences): Promise<NotificationPreferences> =>
    apiClient
      .put<NotificationPreferences>(endpoints.profile.notificationPreferences, payload)
      .then(res => res.data),
};
