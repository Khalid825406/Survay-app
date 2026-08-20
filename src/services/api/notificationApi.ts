import { apiClient } from './client';
import { endpoints } from './endpoints';
import { AppNotification, PaginatedResponse, RegisterFcmTokenRequest } from '@/types';
import { PageParams } from './walletApi';

export const notificationApi = {
  list: (params: PageParams = {}): Promise<PaginatedResponse<AppNotification>> =>
    apiClient
      .get<PaginatedResponse<AppNotification>>(endpoints.notification.list, { params })
      .then(res => res.data),

  markRead: (id: string): Promise<void> =>
    apiClient.post(endpoints.notification.markRead(id)).then(() => undefined),

  registerFcmToken: (payload: RegisterFcmTokenRequest): Promise<void> =>
    apiClient.post(endpoints.notification.registerToken, payload).then(() => undefined),
};
