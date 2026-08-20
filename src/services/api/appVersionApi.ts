import { apiClient } from './client';
import { endpoints } from './endpoints';
import { AppVersionInfo } from '@/types';

export const appVersionApi = {
  check: (): Promise<AppVersionInfo> =>
    apiClient.get<AppVersionInfo>(endpoints.app.version).then(res => res.data),
};
