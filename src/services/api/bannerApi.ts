import { apiClient } from './client';
import { endpoints } from './endpoints';
import { Banner, BannerPlacement } from '@/types';

export const bannerApi = {
  list: (placement: BannerPlacement): Promise<Banner[]> =>
    apiClient.get<Banner[]>(endpoints.banner.list, { params: { placement } }).then(res => res.data),
};
